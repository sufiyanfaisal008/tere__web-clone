const menu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');

menu.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.getElementById('driveForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button');
            const input = this.querySelector('input');
            
            if(input.value) {
                btn.innerText = "LINK SENT!";
                btn.style.backgroundColor = "#22C55E";
                setTimeout(() => {
                    btn.innerText = "APPLY TO DRIVE";
                    btn.style.backgroundColor = "black";
                    input.value = "";
                }, 3000);
            }
        });