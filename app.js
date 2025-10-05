const projectVideo1 = document.getElementById('projectVideo1');
const projectVideo2 = document.getElementById('projectVideo2');
const projectVideo3 = document.getElementById('projectVideo3');

const videos = [projectVideo1, projectVideo2, projectVideo3].filter(Boolean);

videos.forEach((video) => {
    video.addEventListener('mousover',function(){
        video.play()
        hoverSign.classList.add("active")
    });

    video.addEventListener('mouseout', () => {
        video.pause();
        hoverSign.classList.remove("active")
    });
});



// Contact form functionality
function sendMessage() {
    const nameInput = document.querySelector('input[placeholder="Your full name"]');
    const emailInput = document.querySelector('input[placeholder="Your email"]');
    const messageInput = document.querySelector('.input-message');
    
    if (!nameInput.value || !emailInput.value || !messageInput.value) {
        alert('Please fill in all fields!');
        return;
    }
    
    // Create mailto link with form data
    const subject = 'Portfolio Contact from ' + nameInput.value;
    const body = 'Name: ' + nameInput.value + '\nEmail: ' + emailInput.value + '\n\nMessage:\n' + messageInput.value;
    
    const mailtoLink = 'mailto:yashsaraswat834@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    
    // Open default email client
    window.open(mailtoLink);
    
    // Clear form
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';
    
    alert('Thank you! Your message has been send');
}
