
require("dotenv").config();


const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");



const app = express();


app.use(cors({
  origin: "rs-bath-tiles.vercel.app"
}));
app.use(express.json());


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});


app.post("/api/enquiry", async (req, res) => {
  const { name, phone, email, enquiryType, product, message } = req.body;

  if (!name || !phone) {
    return res.status(400).json({
      success: false,
      msg: "Required fields missing"
    });
  }

  try {
    await transporter.sendMail({
      from: `"RSBath & Tiles Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: "New Website Enquiry - RSBath & Tiles",
      html: `
        <h2>New Enquiry Received</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Email:</b> ${email || "Not provided"}</p>
        <p><b>Enquiry Type:</b> ${enquiryType}</p>
        <p><b>Product:</b> ${product}</p>
        <p><b>Message:</b> ${message}</p>
      `
    });

    const whatsappMessage = encodeURIComponent(
`New Enquiry from RSBath & Tiles Website
Name: ${name}
Phone: ${phone}
Email: ${email}
Enquiry Type: ${enquiryType}
Product: ${product}
Message: ${message}`
    );

    res.json({
      success: true,
      whatsappLink: `https://wa.me/8447533982?text=${whatsappMessage}`
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, msg: "Server error" });
  }
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`RSBath backend running on port ${PORT}`);
});
