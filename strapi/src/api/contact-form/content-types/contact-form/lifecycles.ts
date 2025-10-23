export default {
  async afterCreate(event: any) {
    const { result } = event;

    try {
      await strapi
        .plugin('email')
        .service('email')
        .send({
          to: process.env.ADMIN_EMAIL, // Your admin email
          replyTo: result.email, // So you can reply directly to the user
          subject: `New Contact Form: ${result.name}`,
          text: `
  New Contact Form Submission
  
  Name: ${result.name}
  Email: ${result.email}
  Message: ${result.message}
  
  Submitted at: ${new Date().toLocaleString()}
          `,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
                📩 New Contact Form Submission
              </h2>
              
              <table style="border-collapse: collapse; width: 100%; margin-top: 20px;">
                <tr>
                  <td style="padding: 12px; border: 1px solid #ddd; background-color: #f8f9fa; font-weight: bold; width: 100px;">Name:</td>
                  <td style="padding: 12px; border: 1px solid #ddd;">${result.name}</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ddd; background-color: #f8f9fa; font-weight: bold;">Email:</td>
                  <td style="padding: 12px; border: 1px solid #ddd;">
                    <a href="mailto:${result.email}" style="color: #007bff; text-decoration: none;">${result.email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ddd; background-color: #f8f9fa; font-weight: bold; vertical-align: top;">Message:</td>
                  <td style="padding: 12px; border: 1px solid #ddd; white-space: pre-wrap;">${result.message}</td>
                </tr>
                <tr>
                  <td style="padding: 12px; border: 1px solid #ddd; background-color: #f8f9fa; font-weight: bold;">Time:</td>
                  <td style="padding: 12px; border: 1px solid #ddd;">${new Date().toLocaleString()}</td>
                </tr>
              </table>
              
              <div style="margin-top: 20px; padding: 15px; background-color: #e7f3ff; border-left: 4px solid #007bff; border-radius: 4px;">
                <p style="margin: 0; color: #004085; font-size: 14px;">
                  💡 <strong>Quick Reply:</strong> Simply reply to this email to respond directly to ${result.name}
                </p>
              </div>
            </div>
          `,
        });

      strapi.log.info(
        `Contact form email sent to admin for submission from ${result.email}`
      );
    } catch (err) {
      strapi.log.error('Failed to send contact form email:', err);
    }
  },
};
