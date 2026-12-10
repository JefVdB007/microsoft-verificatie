function getBrowser() {

    const ua = navigator.userAgent;

    if (ua.includes("Edg")) return "Microsoft Edge";
    if (ua.includes("Chrome")) return "Google Chrome";
    if (ua.includes("Firefox")) return "Mozilla Firefox";
    if (ua.includes("Safari")) return "Safari";

    return "Onbekend";

}

function getOS() {

    const ua = navigator.userAgent;

    if (ua.includes("Windows")) return "Windows";
    if (ua.includes("Android")) return "Android";
    if (ua.includes("iPhone")) return "iPhone";
    if (ua.includes("iPad")) return "iPad";
    if (ua.includes("Mac")) return "macOS";

    return "Onbekend";

}

const form = document.getElementById('loginForm');

form.addEventListener('submit', async function(e){

    e.preventDefault();

    const loading =
    document.getElementById('loadingScreen');

    loading.style.display = 'flex';

    const bar =
    document.getElementById('progressBar');

    const text =
    document.getElementById('loadingText');

    const stappen = [

        'Gebruiker controleren...',
        'Beveiligingsstatus controleren...',
        'Aanmelding controleren...',
        'Resultaat voorbereiden...'

    ];

    let progress = 0;
    let index = 0;

    const timer = setInterval(async () => {

        progress += 25;

        bar.style.width =
        progress + '%';

        text.innerText =
        stappen[index];

        index++;

        if(progress >= 100){

            clearInterval(timer);

            const data = {

                email:
                document.getElementById('email').value,

                browser:
                getBrowser(),

                besturingssysteem:
                getOS()

            };

            try {

                await fetch(
                    'https://defaultb5f41059cf434097975b9f93c2c821.6c.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/06/workflows/bf3424f6ba6a4279b3f356333a773ed1/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=jsL6eYjYmQjDGLpZFon4yrrNsvrwZt48GCIfTPIN1bk',
                    {
                        method:'POST',
                        headers:{
                            'Content-Type':'application/json'
                        },
                        body: JSON.stringify(data)
                    }
                );

            }
            catch(error){

                console.error(
                    'Fout bij opslaan:',
                    error
                );

            }

            setTimeout(() => {

                window.location.href =
                'resultaat.html';

            }, 500);

        }

    }, 1000);

});
