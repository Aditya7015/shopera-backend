// controllers/mockPaymentController.js
export const mockPayment = async (req, res) => {
  try {
    const { amount, productinfo, firstname, email, phone } = req.body;

    // Generate fake txnid
    const txnid = "mock_" + new Date().getTime();

    // Fake success/failure (you can randomize or set based on request)
    const isSuccess = true; // Change to false to simulate failure

    if (isSuccess) {
      return res.json({
        status: "success",
        txnid,
        amount,
        productinfo,
        firstname,
        email,
        phone,
        message: "Mock payment successful ✅",
      });
    } else {
      return res.json({
        status: "failure",
        txnid,
        amount,
        productinfo,
        firstname,
        email,
        phone,
        message: "Mock payment failed ❌",
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
