interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

class EmailService {
  async sendEmail(payload: EmailPayload): Promise<void> {
    // Dev-level implementation
    // In real prod: nodemailer / SES / SendGrid

    console.log("📧 Sending email...");
    console.log("To:", payload.to);
    console.log("Subject:", payload.subject);
    console.log("Body:", payload.html);

    return Promise.resolve();
  }

  async sendPasswordResetEmail(
    email: string,
    resetLink: string
  ): Promise<void> {
    await this.sendEmail({
      to: email,
      subject: "Reset your password",
      html: `<p>Click to reset password:</p><a href="${resetLink}">${resetLink}</a>`,
    });
  }

  async sendWelcomeEmail(email: string): Promise<void> {
    await this.sendEmail({
      to: email,
      subject: "Welcome to Music App 🎵",
      html: "<h1>Welcome to our music platform!</h1>",
    });
  }
}

export const emailService = new EmailService();
