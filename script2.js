function validate(e) {
    e.prevendefault();

    const email = document.getElementById('email').value;
    const pass  = document.getElementById('password').value;
    const age = document.getElementById('age').value;
    const msgBox = document.getElementById('message');


    let message ='';

    if (email === ''){
        message='Please enter an email';
        msgBox.style.color = 'red';
    } else if (pass === '') {
        message ='password must be at least 8 chaacters';
        msgBox.style.color ='red';
    } else if (age === ''){
        message ='Age must be betwen 12 and 50.';
        msgBox.style.color ='red';
    }

    else{
        message ='Login succassful!';
        msgBox.style.color = 'green';
    }
    msgBox.innerText = message;
}