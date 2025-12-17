import nodemailer from 'nodemailer';

// For development: emails will be logged to console instead of sent
// For production: configure with real SMTP settings
const transporter = nodemailer.createTransport({
  // Development mode - just log emails
  streamTransport: true,
  newline: 'unix',
  buffer: true
});

// For real email sending, uncomment and configure:
/*
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "your-email@gmail.com",
    pass: "your-app-password"
  }
});
*/

export const sendWelcomeEmail = async (email, username) => {
  const mailOptions = {
    from: '"Auth System" <noreply@authsystem.com>',
    to: email,
    subject: 'Welcome to our Auth System!',
    html: `
      <h1>Welcome ${username}!</h1>
      <p>Thank you for signing up. Your account has been successfully created.</p>
      <p>You can now log in to your account.</p>
      <br>
      <p>Best regards,<br>The Auth System Team</p>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    
    // For development: log the email content
    if (info.message) {
      console.log('\n📧 Email "sent" (development mode):');
      console.log('To:', email);
      console.log('Subject:', mailOptions.subject);
      console.log('Content:\n', info.message.toString());
    }
    
    return { success: true };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error };
  }
};

export const sendLoginNotification = async (email, username) => {
  const mailOptions = {
    from: '"Auth System" <noreply@authsystem.com>',
    to: email,
    subject: 'New Login Detected',
    html: `
      <h1>Hello ${username}!</h1>
      <p>We detected a new login to your account.</p>
      <p>If this wasn't you, please secure your account immediately.</p>
      <br>
      <p>Best regards,<br>The Auth System Team</p>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    
    if (info.message) {
      console.log('\n📧 Email "sent" (development mode):');
      console.log('To:', email);
      console.log('Subject:', mailOptions.subject);
      console.log('Content:\n', info.message.toString());
    }
    
    return { success: true };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error };
  }
};

export default transporter;
