document.addEventListener("DOMContentLoaded", function () {
    // Select the send email button correctly
    const sendEmailButton = document.getElementById('sendEmailButton');
    
    fetch('congressmen.json')
        .then(response => response.json())
        .then(data => {
            const congressmen = data.congressmen;

            // Select the email text area for displaying the default message
            const emailTextArea = document.getElementById('emailText');


            const defaultEmailBody = `Dear Sir/Madam,

I wish to bring to your attention an X account with the handle @abdsayedd, operated by an individual named Abdul Sayyed, reportedly residing in Lund, Sweden. The account has been consistently posting content that appears to glorify terrorism and could potentially contribute to the spread of extremist narratives online.

Given the sensitive nature of this issue, I respectfully request your office to review this matter and take any action you deem appropriate in accordance with Swedish law.

Thank you for your attention and efforts in safeguarding public safety.

Sincerely`;
            // Display the initial default email body
            emailTextArea.textContent = defaultEmailBody;

            // Concatenate all emails into a single string
            const allEmailAddresses = congressmen.map(congressman => congressman.email).join(',');

            // Add event listener to the send email button
            sendEmailButton.addEventListener("click", function () {
                const mailtoLink = `mailto:${allEmailAddresses}?subject=${encodeURIComponent('Report of Extremist Content on X Account (@abdsayedd)')}&body=${encodeURIComponent(defaultEmailBody)}`;
                
                // Set mailto link and update email content preview in textarea
                sendEmailButton.href = mailtoLink;
                emailTextArea.textContent = defaultEmailBody;
            });
        })
        .catch(error => console.error('Error loading congressman data:', error));
});
