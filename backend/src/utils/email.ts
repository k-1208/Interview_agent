interface InterviewEmailTemplateData {
  candidateName: string;
  jobTitle: string;
  campaignName: string;
  interviewLink: string;
}

export const generateInterviewEmailTemplate = (data: InterviewEmailTemplateData) => {
  const { candidateName, jobTitle, campaignName, interviewLink } = data;

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #007bff; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { padding: 30px; background-color: #f9f9f9; border-radius: 0 0 8px 8px; }
          .button { display: inline-block; padding: 12px 30px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .button:hover { background-color: #0056b3; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
          .info-box { background-color: #e7f3ff; padding: 15px; border-left: 4px solid #007bff; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎯 Interview Invitation</h1>
          </div>
          <div class="content">
            <h2>Hello ${candidateName || 'Candidate'},</h2>
            <p>Congratulations! You have been invited to participate in an interview for the position of <strong>${jobTitle}</strong>.</p>
            
            <div class="info-box">
              <p style="margin: 5px 0;"><strong>📋 Campaign:</strong> ${campaignName}</p>
              <p style="margin: 5px 0;"><strong>💼 Position:</strong> ${jobTitle}</p>
            </div>

            <p>Please click the button below to start your interview at your convenience:</p>
            
            <div style="text-align: center;">
              <a href="${interviewLink}" class="button">🚀 Start Interview</a>
            </div>
            
            <p style="font-size: 14px; color: #666;">Or copy and paste this link in your browser:</p>
            <p style="word-break: break-all; color: #007bff; background-color: #fff; padding: 10px; border-radius: 4px; font-family: monospace; font-size: 12px;">
              ${interviewLink}
            </p>
            
            <p style="margin-top: 30px;">Good luck with your interview! We look forward to learning more about you.</p>
            
            <p style="margin-top: 20px; font-size: 14px; color: #666;">
              Best regards,<br>
              <strong>The Recruitment Team</strong>
            </p>
          </div>
          <div class="footer">
            <p>This is an automated message. Please do not reply to this email.</p>
            <p>© ${new Date().getFullYear()} All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `;

  const textContent = `
    Hello ${candidateName || 'Candidate'},

    You have been invited to participate in an interview for the position of ${jobTitle}.
    
    Campaign: ${campaignName}
    
    Please visit the following link to start your interview:
    ${interviewLink}
    
    Good luck with your interview!
    
    Best regards,
    The Recruitment Team
    
    ---
    This is an automated message. Please do not reply to this email.
  `;

  const subject = `Interview Invitation for ${jobTitle} Position`;

  return {
    subject,
    htmlContent,
    textContent,
  };
};