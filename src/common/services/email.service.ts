import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { mailConfig } from 'src/config/mail.config';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  private transporter = nodemailer.createTransport({
    host: mailConfig.host,
    port: mailConfig.port,
    secure: mailConfig.secure,
    auth: mailConfig.auth,
    tls: mailConfig.tls,
  });

  async sendTaskEmail(email: string, title: string) {
    try {
      const result = await this.transporter.sendMail({
        from: mailConfig.from,
        to: email,
        subject: `📌 New Task Assigned: ${title}`,
        html: this.buildTemplate(title),
      });

      this.logger.log(`📨 Email sent to ${email}`);
      return result;
    } catch (error) {
      this.logger.error('❌ Email sending failed', error.stack);
      throw error;
    }
  }

  private buildTemplate(title: string) {
    return `
      <div style="font-family: Arial; padding: 20px;">
        <h2>📌 Task Notification</h2>
        <p>You have a new task assigned:</p>
        <div style="padding:10px;border:1px solid #ddd;">
          <strong>${title}</strong>
        </div>
        <p style="color:gray;margin-top:20px;">
          Automated system message
        </p>
      </div>
    `;
  }
}