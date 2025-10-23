module.exports = ({ env }) => ({
  email: {
    config: {
      provider: 'nodemailer',
      providerOptions: {
        host: 'smtp.resend.com',
        port: 465,
        secure: true,
        auth: {
          user: 'resend',
          pass: env('RESEND_API_KEY'),
        },
      },
      settings: {
        defaultFrom: env('RESEND_FROM_EMAIL'), // Change this
        defaultReplyTo: env('RESEND_FROM_EMAIL'),
      },
    },
  },
});
