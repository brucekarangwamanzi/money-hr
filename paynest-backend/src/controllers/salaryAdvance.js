const { SalaryAdvance, Employee, SalaryAdvanceAudit } = require('../models');


exports.createAdvance = async (req, res) => {
  try {
    const { amount } = req.body;

    // employees must have employeeId linked in JWT
    if (req.user.role === 'employee' && !req.user.employeeId) {
      return res.status(400).json({ error: 'EmployeeId missing in token' });
    }

    const advance = await SalaryAdvance.create({
      employeeId: req.user.role === 'employee' ? req.user.employeeId : req.body.employeeId,
      amount,
      status: 'pending'
    });

    res.status(201).json(advance);
  } catch (err) {
    console.error('Create advance error:', err);
    res.status(500).json({ error: 'Failed to request advance' });
  }
};

exports.getAdvances = async (req, res) => {
  try {
    let advances;

    if (req.user.role === 'employee') {
      // employees see only their own
      advances = await SalaryAdvance.findAll({ where: { employeeId: req.user.employeeId } });
    } else {
      // hr/admin see all
      advances = await SalaryAdvance.findAll();
    }

    res.json(advances);
  } catch (err) {
    console.error('Get advances error:', err);
    res.status(500).json({ error: 'Failed to fetch advances' });
  }
};

exports.updateAdvance = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body; // e.g. "approved", "rejected"

    const advance = await SalaryAdvance.findByPk(id);
    if (!advance) return res.status(404).json({ error: 'Advance not found' });

    // employees cannot approve/reject their own requests
    if (req.user.role === 'employee') {
      return res.status(403).json({ error: 'Employees cannot update advances' });
    }

    advance.status = status;
    await advance.save();

     await SalaryAdvanceAudit.create({
      advanceId: advance.id,
      action: status,
      notes: notes || null,
      actedBy: req.user.id,  // from JWT payload
    });

    res.json({ message: 'Advance updated', advance });
  } catch (err) {
    console.error('Update advance error:', err);
    res.status(500).json({ error: 'Failed to update advance' });
  }
};

exports.deleteAdvance = async (req, res) => {
  try {
    const { id } = req.params;
    const advance = await SalaryAdvance.findByPk(id);
    if (!advance) return res.status(404).json({ error: 'Advance not found' });

    await advance.destroy();
    res.json({ message: 'Advance deleted' });
  } catch (err) {
    console.error('Delete advance error:', err);
    res.status(500).json({ error: 'Failed to delete advance' });
  }
};

exports.getAdvanceAudits = async (req, res) => {
  try {
    const { id } = req.params;
    const logs = await SalaryAdvanceAudit.findAll({
      where: { advanceId: id },
      include: ['User'], // will show who acted
      order: [['actedAt', 'DESC']],
    });

    res.json(logs);
  } catch (err) {
    console.error('Get audits error:', err);
    res.status(500).json({ error: 'Failed to fetch audit logs' });
  }
};
