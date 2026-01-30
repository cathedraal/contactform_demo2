// name input
const nameInputContainer = document.getElementById('name-input-container')
const nameInputField = document.getElementById('name-input')
const nameInputImg = document.getElementById('img-name')
const nameInputImgLight = document.getElementById('img-name-light')

// email input
const emailContainer = document.getElementById('email-container')
const emailInputContainer = document.getElementById('email-input-container')
const emailInputField = document.getElementById('email-input')
const emailInputImg = document.getElementById('img-email')
const emailInputImgLight = document.getElementById('img-email-light')

// course input
const courseInputContainer = document.getElementById('course-input')
const courseInputField = document.getElementById('dropdown-course')
const courseInputImg = document.getElementById('img-dropdown')
const courseInputImgLight = document.getElementById('img-dropdown-light')

// course input buttons
const elearningButton = document.getElementById("e-class-button")
const elearningImg = document.getElementById('img-eclass')
const elearningImgLight = document.getElementById('img-eclass-light')
const virtualClassroomButton = document.getElementById("virtual-classroom-button")
const virtualClassroomImg = document.getElementById('img-virtualclassroom')
const virtualClassroomImgLight = document.getElementById('img-virtualclassroom-light')

// question input
const questionInputContainer = document.getElementById("question-input-container")
const questionInputField = document.getElementById('question-input')
const questionInputImg = document.getElementById('img-input-question')
const questionInputImgLight = document.getElementById('img-input-question-light')

// ask question button
const submitButton = document.getElementById('ask-question-button')

// containers
const footer = document.getElementById('section-footer')
const leftContainer = document.getElementById('left-container')

// footer buttons
const ruButton = document.getElementById('ru-button')
const deButton = document.getElementById('de-button')
const enButton = document.getElementById('en-button')
const lightThemeButton = document.getElementById('light-theme')
const darkThemeButton = document.getElementById('dark-theme')

// text labels
const leftContainerTitle = document.getElementById('leftcontainer-title')
const leftContainerSubtitle = document.getElementById('leftcontainer-subtitle')
const footerParagraph = document.getElementById('footer-paragraph')
const dropdownTitle1 = document.getElementById('title-1')
const dropdownTitleOther = document.getElementById('title-other')

// error container
const emailInvalidContainer = document.createElement('div')
emailInvalidContainer.classList.add('email-invalid-container')
const emailInvalidLabel = document.createElement('div')
emailInvalidLabel.classList.add('email-invalid-label')
emailInvalidContainer.appendChild(emailInvalidLabel)

const emailInvalidImg = document.createElement('img')
emailInvalidImg.classList.add('email-invalid-img')
emailInvalidImg.src = 'icons/erroremail.png'
emailInvalidImg.alt = 'invalid'

const emailInvalidText = document.createElement('p')
emailInvalidText.classList.add('email-invalid-text')
emailInvalidText.textContent = "Неверный формат"
emailInvalidText.style.color = '#E86363'

emailInvalidLabel.appendChild(emailInvalidImg)
emailInvalidLabel.appendChild(emailInvalidText)

const emailInvalidDescription = document.createElement('div')
emailInvalidDescription.classList.add('email-invalid-description')
emailInvalidDescription.textContent = 'Почта введена неверно. Попробуйте ещё раз.'
emailInvalidDescription.style.color = '#555555'

emailInvalidContainer.appendChild(emailInvalidDescription)
emailInvalidContainer.style.display = 'none'
emailContainer.appendChild(emailInvalidContainer)

// variables
let userName = '';
let userEmail = '';
let userCourseChosen = '';
let userFormatChosen = '';
let userQuestion = '';
let language = '';

// themes
const themes = {
    light: {
        bodyBackground: '#ffffff',

        leftContainer: {
            container: '#f7f7f7',
            border: '#dfdfdf',
            title: "#111111",
            subtitle: '#7c7c7c',
        },
        rightContainer: {
            container: '#f7f7f7',
            border: "#dfdfdf",
            containerFocusBackground: '#ffffff',
            containerFocusValue: "#616161",
            containerFocusNoValue: "#c1c1c1",
        },
        footer: {
            container: '#f7f7f7',
            border: '#dfdfdf',
            title: '7c7c7c',
            button: '#efefef',
            buttonText: "#c1c1c1",
            buttonBorder: "#dfdfdf",
            buttonPressed: '#e3e3e3',
            buttonPressedText: "#919191",
        }
    },

    dark: {
        bodyBackground: '#222222',

        leftContainer: {
            container: '#2d2d2d',
            border: '#424242',
            title: "#ffffff",
            subtitle: '#7c7c7c',
        },
        rightContainer: {
            container: '#2d2d2d',
            border: "#424242",
            containerFocusBackground: '#222222',
            containerFocusValue: "#ffffff",
            containerFocusNoValue: "#4c4c4c",
        },
        footer: {
            container: '#2d2d2d',
            border: '#424242',
            title: '7c7c7c',
            button: '#282828',
            buttonText: "#7d7d7d",
            buttonBorder: "#424242",
            buttonPressed: '#404040',
            buttonPressedText: "#d6d6d6",
        }
    }
}

let currentTheme = 'light'

ruButton.style.backgroundColor = '#e3e3e3'
ruButton.style.color = '#919191'

nameInputField.addEventListener('focus', () => {
    nameInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.containerFocusBackground
    nameInputContainer.style.borderColor = themes[currentTheme].rightContainer.border
    nameInputImgLight.style.opacity = 1.0
    nameInputImg.style.opacity = 0.6
    nameInputField.style.color = themes[currentTheme].rightContainer.containerFocusValue
});

nameInputField.addEventListener('blur', () => {
    if (nameInputField.value !== '') {
        userName = nameInputField.value
        nameInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.containerFocusBackground
        nameInputImgLight.style.opacity = 1.0
        nameInputImg.style.opacity = 0.6
        nameInputField.style.color = themes[currentTheme].rightContainer.containerFocusValue
    } else {
        nameInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.container
        nameInputField.style.color = themes[currentTheme].rightContainer.containerFocusNoValue
        nameInputImgLight.style.opacity = 0.3
        nameInputImg.style.opacity = 0.3
    }
});

emailInputField.addEventListener('focus', () => {
    emailInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.containerFocusBackground
    emailInputContainer.style.borderColor = themes[currentTheme].rightContainer.border
    emailInputImgLight.style.opacity = 1.0
    emailInputImg.style.opacity = 0.6
    emailInputField.style.color = themes[currentTheme].rightContainer.containerFocusValue
});

emailInputField.addEventListener('blur', () => {
    if (emailInputField.value !== '') {
        userEmail = emailInputField.value
        emailInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.containerFocusBackground
        emailInputField.style.color = themes[currentTheme].rightContainer.containerFocusValue
        emailInputImgLight.style.opacity = 1.0
        emailInputImg.style.opacity = 0.6
    } else {
        emailInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.container
        emailInputField.style.color = themes[currentTheme].rightContainer.containerFocusNoValue
        emailInputImgLight.style.opacity = 0.3
        emailInputImg.style.opacity = 0.3
    }
});

courseInputField.addEventListener('focus', () => {
    courseInputField.style.color = themes[currentTheme].rightContainer.containerFocusValue
    courseInputContainer.style.borderColor = themes[currentTheme].rightContainer.border
    courseInputImgLight.style.opacity = 1.0
    courseInputImg.style.opacity = 0.6
    courseInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.containerFocusBackground
});

courseInputField.addEventListener('blur', () => {
    if (courseInputField.value !== '') {
        userCourseChosen = courseInputField.value
        courseInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.containerFocusBackground
        courseInputField.style.color = themes[currentTheme].rightContainer.containerFocusValue
        courseInputImgLight.style.opacity = 1.0
        courseInputImg.style.opacity = 0.6
    } else {
        courseInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.container
        courseInputField.style.color = themes[currentTheme].rightContainer.containerFocusNoValue
        courseInputImgLight.style.opacity = 0.3
        courseInputImg.style.opacity = 0.3
    }
});

elearningButton.addEventListener('click', () => {
    userFormatChosen = 'E-Learning'
    elearningButton.style.borderColor = themes[currentTheme].rightContainer.border
    virtualClassroomButton.style.borderColor = themes[currentTheme].rightContainer.border
    elearningImgLight.style.opacity = 1.0
    elearningImg.style.opacity = 0.6
    virtualClassroomImg.style.opacity = 0.3
    virtualClassroomImgLight.style.opacity = 0.3
    elearningButton.style.backgroundColor = themes[currentTheme].rightContainer.containerFocusBackground
    virtualClassroomButton.style.backgroundColor = themes[currentTheme].rightContainer.container
});

virtualClassroomButton.addEventListener('click', () => {
    userFormatChosen = 'Virtual-Classroom'
    virtualClassroomButton.style.borderColor = themes[currentTheme].rightContainer.border
    elearningButton.style.borderColor = themes[currentTheme].rightContainer.border
    virtualClassroomImgLight.style.opacity = 1.0
    virtualClassroomImg.style.opacity = 0.6
    elearningImgLight.style.opacity = 0.3
    elearningImg.style.opacity = 0.3
    elearningButton.style.backgroundColor = themes[currentTheme].rightContainer.container
    virtualClassroomButton.style.backgroundColor = themes[currentTheme].rightContainer.containerFocusBackground
});

questionInputField.addEventListener('focus', () => {
    questionInputContainer.style.borderColor = themes[currentTheme].rightContainer.border
    questionInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.containerFocusBackground
    questionInputImgLight.style.opacity = 1.0
    questionInputImg.style.opacity = 0.6
    questionInputField.style.color = themes[currentTheme].rightContainer.containerFocusValue
});

questionInputField.addEventListener('blur', () => {
    if (questionInputField.value !== '') {
        userQuestion = questionInputField.value
        questionInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.containerFocusBackground
        questionInputImgLight.style.opacity = 1.0
        questionInputImg.style.opacity = 0.6
        questionInputField.style.color = themes[currentTheme].rightContainer.containerFocusValue
    } else {
        questionInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.container
        questionInputField.style.color = themes[currentTheme].rightContainer.containerFocusNoValue
        questionInputImgLight.style.opacity = 0.3
        questionInputImg.style.opacity = 0.3
    }
});

ruButton.addEventListener('click', () => {
    console.log('ru!')
    language = 'russian'

    ruButton.style.backgroundColor = themes[currentTheme].footer.buttonPressed
    ruButton.style.color = themes[currentTheme].footer.buttonPressedText

    deButton.style.backgroundColor = themes[currentTheme].footer.button
    deButton.style.color = themes[currentTheme].footer.buttonText
    enButton.style.backgroundColor = themes[currentTheme].footer.button
    enButton.style.color = themes[currentTheme].footer.buttonText

    leftContainerTitle.textContent = 'Напишите нам, если остались вопросы.'
    leftContainerSubtitle.textContent = 'Мы свяжемся с Вами в течение 24 часов'
    footerParagraph.textContent = 'Международные курсы по охране труда, доступные каждому человеку.'
    nameInputField.placeholder = 'Как к Вам обращаться?'
    emailInputField.placeholder = 'Ваш E-Mail'
    dropdownTitle1.textContent = 'Выберите курс'
    dropdownTitleOther.textContent = 'Другое'
    questionInputField.placeholder = 'Задайте вопрос...'
    submitButton.textContent = 'Задать вопрос'
    emailInvalidText.textContent = 'Неверный формат'
    emailInvalidDescription.textContent = 'Почта введена некорректно. Попробуйте ещё раз.'
});

deButton.addEventListener('click', () => {
    console.log('de!')
    language = 'german'

    deButton.style.backgroundColor = themes[currentTheme].footer.buttonPressed
    deButton.style.color = themes[currentTheme].footer.buttonPressedText

    enButton.style.backgroundColor = themes[currentTheme].footer.button
    enButton.style.color = themes[currentTheme].footer.buttonText
    ruButton.style.backgroundColor = themes[currentTheme].footer.button
    ruButton.style.color = themes[currentTheme].footer.buttonText

    leftContainerTitle.textContent = 'Schreiben Sie uns, falls Sie fragen haben.'
    leftContainerSubtitle.textContent = 'Wir antworten Sie gerne innerhalb von 24 Stunden.'
    footerParagraph.textContent = 'Internationale Kurse für Arbeitsschutz, zugänglich für alle.'
    nameInputField.placeholder = 'Wie heißen Sie?'
    emailInputField.placeholder = 'Ihre E-Mail'
    dropdownTitle1.textContent = 'Kurs auswählen'
    dropdownTitleOther.textContent = 'Andere'
    questionInputField.placeholder = 'Stellen Sie eine Frage...'
    submitButton.textContent = 'Frage stellen'
    emailInvalidText.textContent = 'Ungültiger Format'
    emailInvalidDescription.textContent = 'Der Format ist ungültig. Versuchen Sie erneut.'
});

enButton.addEventListener('click', () => {
    console.log('en!')
    language = 'english'

    enButton.style.backgroundColor = themes[currentTheme].footer.buttonPressed
    enButton.style.color = themes[currentTheme].footer.buttonPressedText

    ruButton.style.backgroundColor = themes[currentTheme].footer.button
    ruButton.style.color = themes[currentTheme].footer.buttonText
    deButton.style.backgroundColor = themes[currentTheme].footer.button
    deButton.style.color = themes[currentTheme].footer.buttonText

    leftContainerTitle.textContent = 'Write us in case having any questions.'
    leftContainerSubtitle.textContent = 'We will contact with you within 24 hours.'
    footerParagraph.textContent = 'International occupational health and safety courses accessible to everyone.'
    nameInputField.placeholder = 'What is your name?'
    emailInputField.placeholder = 'Your e-Mail'
    dropdownTitle1.textContent = 'Choose a course'
    dropdownTitleOther.textContent = 'Other'
    questionInputField.placeholder = 'Ask a question...'
    submitButton.textContent = 'Ask a question'
    emailInvalidText.textContent = 'Wrong format'
    emailInvalidDescription.textContent = 'The written E-Mail is in wrong format. Try again.'
});

lightThemeButton.addEventListener('click', () => {
    console.log('light')
    currentTheme = 'light'

    nameInputImg.style.display = 'flex'
    nameInputImgLight.style.display = 'none'
    emailInputImg.style.display = 'flex'
    emailInputImgLight.style.display = 'none'
    courseInputImg.style.display = 'flex'
    courseInputImgLight.style.display = 'none'
    elearningImg.style.display = 'flex'
    elearningImgLight.style.display = 'none'
    virtualClassroomImg.style.display = 'flex'
    virtualClassroomImgLight.style.display = 'none'
    questionInputImg.style.display = 'flex'
    questionInputImgLight.style.display = 'none'

    lightThemeButton.style.backgroundColor = '#e3e3e3'
    lightThemeButton.style.color = '#919191'
    lightThemeButton.style.borderColor = '#dfdfdf'

    darkThemeButton.style.backgroundColor = '#efefef'
    darkThemeButton.style.color = '#c1c1c1'
    darkThemeButton.style.borderColor = '#dfdfdf'

    document.body.style.backgroundColor = '#ffffff'
    footer.style.backgroundColor = '#f7f7f7'
    footer.style.borderColor = '#dfdfdf'

    leftContainer.style.backgroundColor = '#f7f7f7'
    leftContainer.style.borderColor = '#dfdfdf'

    leftContainerTitle.style.color = '#111111'
    leftContainerSubtitle.style.color = '#7c7c7c'
    footerParagraph.style.color = '#969696'

    nameInputContainer.style.backgroundColor = '#f7f7f7'
    nameInputContainer.style.borderColor = '#dfdfdf'

    emailInputContainer.style.backgroundColor = '#f7f7f7'
    emailInputContainer.style.borderColor = '#dfdfdf'

    courseInputContainer.style.backgroundColor = '#f7f7f7'
    courseInputContainer.style.borderColor = '#dfdfdf'

    questionInputContainer.style.backgroundColor = '#f7f7f7'
    questionInputContainer.style.borderColor = '#dfdfdf'

    elearningButton.style.backgroundColor = '#f7f7f7'
    elearningButton.style.borderColor = '#dfdfdf'

    virtualClassroomButton.style.backgroundColor = '#f7f7f7'
    virtualClassroomButton.style.borderColor = '#dfdfdf'
    
    ruButton.style.backgroundColor = '#e3e3e3'
    ruButton.style.borderColor = '#dfdfdf'

    enButton.style.backgroundColor = '#efefef'
    enButton.style.borderColor = '#dfdfdf'

    deButton.style.backgroundColor = '#efefef'
    deButton.style.borderColor = '#dfdfdf'
});

darkThemeButton.addEventListener('click', () => {
    console.log('dark!')
    currentTheme = 'dark'

    nameInputImg.style.display = 'none'
    nameInputImgLight.style.display = 'flex'
    emailInputImg.style.display = 'none'
    emailInputImgLight.style.display = 'flex'
    courseInputImg.style.display = 'none'
    courseInputImgLight.style.display = 'flex'
    elearningImg.style.display = 'none'
    elearningImgLight.style.display = 'flex'
    virtualClassroomImg.style.display = 'none'
    virtualClassroomImgLight.style.display = 'flex'
    questionInputImg.style.display = 'none'
    questionInputImgLight.style.display = 'flex'

    document.body.style.backgroundColor = '#222222'
    footer.style.backgroundColor = '#2d2d2d'
    footer.style.borderColor = '#424242'

    leftContainer.style.backgroundColor = '#2d2d2d'
    leftContainer.style.borderColor = '#424242'

    leftContainerTitle.style.color = '#ffffff'
    leftContainerSubtitle.style.color = '#AFAFAF'
    footerParagraph.style.color = '#969696'

    nameInputContainer.style.backgroundColor = '#2d2d2d'
    nameInputContainer.style.borderColor = '#424242'

    emailInputContainer.style.backgroundColor = '#2d2d2d'
    emailInputContainer.style.borderColor = '#424242'

    courseInputContainer.style.backgroundColor = '#2d2d2d'
    courseInputContainer.style.borderColor = '#424242'

    questionInputContainer.style.backgroundColor = '#2d2d2d'
    questionInputContainer.style.borderColor = '#424242'

    elearningButton.style.backgroundColor = '#2d2d2d'
    elearningButton.style.borderColor = '#424242'

    virtualClassroomButton.style.backgroundColor = '#2d2d2d'
    virtualClassroomButton.style.borderColor = '#424242'
    
    ruButton.style.backgroundColor = '#404040'
    ruButton.style.borderColor = '#393939'

    enButton.style.backgroundColor = '#282828'
    enButton.style.borderColor = '#393939'

    deButton.style.backgroundColor = '#282828'
    deButton.style.borderColor = '#393939'

    lightThemeButton.style.backgroundColor = '#282828'
    lightThemeButton.style.borderColor = '#393939'

    darkThemeButton.style.backgroundColor = '#404040'
    darkThemeButton.style.borderColor = '#393939'
});

submitButton.addEventListener('click', () => {
    // Берём актуальные значения (важно!)

    let notEmpty = true;
    let emailCorrect = true; 
    const error = '#ff7171ff';
    const normal = themes[currentTheme].rightContainer.border;
    let email = emailInputField.value

    // Сбрасываем бордеры (чтобы ошибки убирались)
    nameInputContainer.style.borderColor = normal;
    emailInputContainer.style.borderColor = normal;
    courseInputContainer.style.borderColor = normal;
    questionInputContainer.style.borderColor = normal;
    elearningButton.style.borderColor = normal;
    virtualClassroomButton.style.borderColor = normal;

    if (userName === '') {
        nameInputContainer.style.borderColor = error;
        notEmpty = false;
    } if (userEmail === '') {
        emailInputContainer.style.borderColor = error;
        notEmpty = false;
    } if (userCourseChosen === '') {
        courseInputContainer.style.borderColor = error;
        notEmpty = false;
    } if (userFormatChosen === '') {
        elearningButton.style.borderColor = error;
        virtualClassroomButton.style.borderColor = error;
        notEmpty = false;
    } if (userQuestion === '') {
        questionInputContainer.style.borderColor = error;
        notEmpty = false;
    } if (!email.includes('@')) {
        emailCorrect = false
        console.log('email wrong')
        emailInvalidContainer.style.display = 'flex'
    } if (!email.includes('.')) {
        emailCorrect = false
        console.log('email wrong')
        emailInvalidContainer.style.display = 'flex'
    } if (email.startsWith('@')) {
        emailCorrect = false
        console.log('email wrong')
        emailInvalidContainer.style.display = 'flex'
    } if (email.endsWith('@')) {
        emailCorrect = false
        console.log('email wrong')
        emailInvalidContainer.style.display = 'flex'
    } if (notEmpty && emailCorrect) {
        sendQuestion();
        emailInvalidContainer.style.display = 'none'
        console.log('email true')
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        // Берём актуальные значения (важно!)

        let notEmpty = true;
        let emailCorrect = true; 
        const error = '#ff7171ff';
        const normal = themes[currentTheme].rightContainer.border;
        let email = emailInputField.value

        // Сбрасываем бордеры (чтобы ошибки убирались)
        nameInputContainer.style.borderColor = normal;
        emailInputContainer.style.borderColor = normal;
        courseInputContainer.style.borderColor = normal;
        questionInputContainer.style.borderColor = normal;
        elearningButton.style.borderColor = normal;
        virtualClassroomButton.style.borderColor = normal;

        if (userName === '') {
            nameInputContainer.style.borderColor = error;
            notEmpty = false;
        } if (userEmail === '') {
            emailInputContainer.style.borderColor = error;
            notEmpty = false;
        } if (userCourseChosen === '') {
            courseInputContainer.style.borderColor = error;
            notEmpty = false;
        } if (userFormatChosen === '') {
            elearningButton.style.borderColor = error;
            virtualClassroomButton.style.borderColor = error;
            notEmpty = false;
        } if (userQuestion === '') {
            questionInputContainer.style.borderColor = error;
            notEmpty = false;
        } if (!email.includes('@')) {
            emailCorrect = false
            console.log('email wrong')
            emailInvalidContainer.style.display = 'flex'
        } if (!email.includes('.')) {
            emailCorrect = false
            console.log('email wrong')
            emailInvalidContainer.style.display = 'flex'
        } if (email.startsWith('@')) {
            emailCorrect = false
            console.log('email wrong')
            emailInvalidContainer.style.display = 'flex'
        } if (email.endsWith('@')) {
            emailCorrect = false
            console.log('email wrong')
            emailInvalidContainer.style.display = 'flex'
        } if (notEmpty && emailCorrect) {
            sendQuestion();
            emailInvalidContainer.style.display = 'none'
            console.log('email true')
        }
    }
});

function sendQuestion () {
    // send to my email
    let params = {
        name: userName,
        email: userEmail,
        subject: userCourseChosen,
        learningType: userFormatChosen,
        message: userQuestion
    }

    emailjs.send('service_807c8ah', 'template_z9re4ur', params)

    if (language === 'russian') {
        alert('Вопрос отправлен успешно!')
    } if (language === 'german') {
        alert('Frage wurde erfolgreich gesendet!')
    } if (language === 'english') {
        alert('Question has been sent succesfully!')
    }

    elearningImg.style.opacity = 0.3
    questionInputImg.style.opacity = 0.3
    virtualClassroomImg.style.opacity = 0.3
    courseInputImg.style.opacity = 0.3
    emailInputImg.style.opacity = 0.3
    nameInputImg.style.opacity = 0.3

    // clear all
    nameInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.container
    nameInputField.value = ''
    emailInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.container
    emailInputField.value = ''
    courseInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.container
    courseInputField.value = ''
    courseInputField.style.color = themes[currentTheme].rightContainer.containerFocusNoValue
    elearningButton.style.backgroundColor = themes[currentTheme].rightContainer.container
    virtualClassroomButton.style.backgroundColor = themes[currentTheme].rightContainer.container
    questionInputContainer.style.backgroundColor = themes[currentTheme].rightContainer.container
    questionInputField.value = ''

    // reset all
    userName = ''
    userEmail = ''
    userCourseChosen = ''
    userFormatChosen = ''
    userQuestion = ''
}