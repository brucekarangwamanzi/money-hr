// src/services/payroll.engine.js

const { TaxRule, DeductionRule, Payroll, PayrollAudit, Employee } = require('../models');
const { Op } = require('sequelize');

class PayrollEngine {
  async runForPeriod(period) {
    // load rules effective for period, country RW
    const taxRules = await TaxRule.findAll({ where: { country: 'RW', effectiveFrom: { [Op.lte]: period }, [Op.or]: [{ effectiveTo: null }, { effectiveTo: { [Op.gte]: period } }] }});
    const deductionRules = await DeductionRule.findAll({ where: { active: true } });

    // fetch employees
    const employees = await Employee.findAll();

    const results = [];
    for (const emp of employees) {
      const gross = parseFloat(emp.salary || 0);
      let taxable = gross;
      // apply pretax deductions (if any) - example: contributions
      // Compute tax using first applicable rule (or merged logic)
      const tax = this.computeTax(taxable, taxRules);
      // compute deductions like RSSB (social security) using rules
      const social = this.computeDeductions(gross, deductionRules);

      const net = +(gross - tax - social.totalEmployeeDeductions).toFixed(2);

      const payrollRow = await Payroll.create({
        employeeId: emp.id,
        month: period,
        gross,
        tax,
        net,
        status: 'Pending'
      });

      // audit entries
      await PayrollAudit.create({
        payrollId: payrollRow.id,
        step: 'tax_calc',
        description: 'Tax calculated using configured rules',
        input: { gross, taxable },
        output: { tax }
      });

      await PayrollAudit.create({
        payrollId: payrollRow.id,
        step: 'social_calc',
        description: 'Social deductions computed',
        input: { gross },
        output: social
      });

      results.push(payrollRow);
    }

    return results;
  }

  computeTax(taxable, taxRules) {
    // taxRules.definition should include brackets like:
    // { brackets: [{ upto: 300000, rate: 0.0 }, { upto: 1000000, rate: 0.2 }, { upto: null, rate: 0.3 }] }
    // Implement progressive tax calculation.
    if (!taxRules || taxRules.length === 0) return 0;
    const def = taxRules[0].definition;
    let tax = 0;
    let remaining = taxable;
    for (const b of def.brackets) {
      if (b.upto == null) {
        tax += remaining * b.rate;
        break;
      }
      const band = Math.min(remaining, b.upto - (b.prevUpto || 0));
      if (band <= 0) continue;
      tax += band * b.rate;
      remaining -= band;
      if (remaining <= 0) break;
    }
    return +tax.toFixed(2);
  }

  computeDeductions(gross, deductionRules) {
    const result = { totalEmployeeDeductions: 0, totalEmployerCosts: 0, breakdown: [] };
    for (const r of deductionRules) {
      const pct = parseFloat(r.percentage || 0);
      const fixed = parseFloat(r.amount || 0);
      let empDed = 0;
      let empCost = 0;
      if (r.type === 'percentage') {
        empDed = +(gross * (pct/100)).toFixed(2);
      } else {
        empDed = fixed;
      }
      result.totalEmployeeDeductions += empDed;
      result.breakdown.push({ name: r.name, employee: empDed, employer: empCost });
    }
    return result;
  }
}

module.exports = new PayrollEngine();
