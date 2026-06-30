// *********************     Side menu     ********************






// *********************     Side menu toggle     ********************




const MenuClick = document.querySelector(".HamburgerMenu-parent")

const SideMenu = document.querySelector(".div-side-menu-parent")

const BlurOverlay = document.querySelector(".blur-overlay-side-menu")

const CloseButton = document.querySelector(".close-side-menu")

const Models = document.querySelector(".models-li")


MenuClick.addEventListener("click", () => {
    document.body.classList.add("no-scroll")
    BlurOverlay.classList.add("active-blur-overlay")
    SideMenu.classList.add("side-menu-open")
    Models.classList.add("active-nav")
});

[BlurOverlay, CloseButton].forEach(element => {
    if (element) {
        element.addEventListener("click", () => {
            body.classList.remove("no-scroll")
            BlurOverlay.classList.remove("active-blur-overlay")
            SideMenu.classList.remove("side-menu-open")
        })
    }
})




// *********************     /////  Side menu toggle  /////     ********************





// *********************     Side menu navigation click     ********************




const li = document.querySelectorAll(".li-side-menu-nav")


li.forEach(xxx => {
    xxx.addEventListener("click", () => {
        li.forEach(el => el.classList.remove("active-nav"))

        xxx.classList.add("active-nav")
    })
})




// *********************     /////  Side menu navigation click  /////     ********************






// *********************     /////  Side menu  /////     ********************







































// *********************     Header     ********************





// *********************     Header img -> video     ********************


const HeaderVideo = document.querySelector('.header-video')

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            HeaderVideo.play().catch(error => console.log("Autoplay-ի սխալ:", error))
        } else {
            HeaderVideo.pause()
        }
    })
}, { threshold: 0.1 })

observer.observe(HeaderVideo)





const stopDiv = document.querySelector(".stopvideo-div")

setTimeout(() => {
    HeaderVideo.style.opacity = "1"
    stopDiv.style.opacity = "1"
}, 2000)


// *********************     /////  Header img -> video  /////     ********************
























// *********************     Header video stop/play     ********************


const stopIcon = document.querySelector(".stopvideo-png")
const playIcon = document.querySelector(".playvideo-png")

function stop() {
    if (HeaderVideo.paused) {
        HeaderVideo.play();

        stopIcon.style.display = "block";
        playIcon.style.display = "none";
    } else {
        HeaderVideo.pause();

        stopIcon.style.display = "none";
        playIcon.style.display = "block";
    }
}


// *********************     /////  Header video stop/play  /////     ********************





























// *********************     Header text,buttons fade-up animation     ********************




const header = document.querySelector(".header")
const h1Header = document.querySelector(".h1-header")
const DiscoverBtn = document.querySelector(".discover-btn")


const observerHeader = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            setTimeout(() => {
                h1Header.classList.add("fade-in-is-visible")
            },200)
            

            setTimeout(() => {
                DiscoverBtn.classList.add("fade-in-is-visible")
            },800)

            obs.unobserve(entry.target)
        }
    })
}, {
    threshold: 0.3
})

observerHeader.observe(header)




// *********************     /////  Header text,buttons fade-up animation  /////     ********************




// *********************     /////  Header  /////     ********************

















































// *********************     Hero section1     ********************





// *********************     Hero section1 car-cards fade-up animation     ********************




const divCarCards = document.querySelector(".div-cars")

const card1 = document.querySelector(".card1")
const card2 = document.querySelector(".card2")
const card3 = document.querySelector(".card3")

const observerHeroCards = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            setTimeout(() => {
                card1.classList.add("fade-in-is-visible")
            }, 200)

            setTimeout(() => {
                card2.classList.add("fade-in-is-visible")
            }, 350)

            setTimeout(() => {
                card3.classList.add("fade-in-is-visible")
            }, 500)

            obs.unobserve(entry.target)
        }

    })
})

observerHeroCards.observe(divCarCards)




// *********************     /////  Hero section1 car-cards fade-up animation  /////     ********************





























// *********************     Hero section1 text fade-up animation     ********************





const divText = document.querySelector(".div-text-hero-section1")

const TextHeroSection1 = document.querySelector(".text-hero-section1")

const observerHeroText = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            setTimeout(() => {
                TextHeroSection1.classList.add("is-visible")
            },200)

            obs.unobserve(entry.target)
        }

    })
})

observerHeroText.observe(divText)





// *********************     /////  Hero section1 text fade-up animation  /////     ********************




// *********************     /////  Hero section1  /////     ********************

















































// *********************     Journey section     ********************




// *********************     Text journey fade-in animation     ********************




const divTextJourney = document.querySelector(".div-textjourney")


const observerTextJourney = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {

        if(entry.isIntersecting) {
            setTimeout(() => {
                JourneyTextWhite.classList.add("fade-in-is-visible")
            }, 10)

            obs.unobserve(entry.target)
        }

    })
}, {
    threshold: 0.8
})

observerTextJourney.observe(divTextJourney)




// *********************     /////  Text journey fade-in animation  /////     ********************




// *********************     /////  Journey section  /////     ********************

















































// *********************     Main section     ********************




// *********************     car-cards flex-basis hover animation     ********************




const rows = document.querySelectorAll(".row-main-car")


rows.forEach(row => {

    const cards = row.querySelectorAll(".main-car")

    cards.forEach(card => {

        const MainCarVideo = card.querySelector(".video-main-car")

        card.addEventListener("mouseenter", () => {

            
            cards.forEach(clear => {
                clear.classList.remove("active", "inactive")

                const arrow = clear.querySelector(".div-main-car-arrow-right-child")
                const explore = clear.querySelector(".div-main-car-explore")

                if (MainCarVideo) {
                    MainCarVideo.pause()
                    MainCarVideo.currentTime = 0
                    MainCarVideo.style.opacity = "0"
                }

                if (arrow) arrow.style.display = "flex"
                if (explore) explore.style.display = "none"
            })

            card.classList.add("active")

            cards.forEach(clear => {
                if (clear !== card) clear.classList.add("inactive")
            })
        })



        card.addEventListener("transitionend", (e) => {
            if (e.propertyName !== "flex-basis") return
            if (!card.classList.contains("active")) return

            const MainCarVideo = card.querySelector(".video-main-car")
            const arrow = card.querySelector(".div-main-car-arrow-right-child")
            const explore = card.querySelector(".div-main-car-explore")

            
            if (MainCarVideo) {
                MainCarVideo.style.opacity = "1"
                MainCarVideo.play().catch(() => {})
            }

            if (arrow) arrow.style.display = "none"
            if (explore) explore.style.display = "flex"
        });

        card.addEventListener("mouseleave", () => {

            const MainCarVideo = card.querySelector(".video-main-car")
            const arrow = card.querySelector(".div-main-car-arrow-right-child")
            const explore = card.querySelector(".div-main-car-explore")

            if (MainCarVideo) {
                MainCarVideo.style.opacity = "0"
                MainCarVideo.pause()
                MainCarVideo.currentTime = 0
            }

            if (arrow) arrow.style.display = "flex"
            if (explore) explore.style.display = "none"
        });
    });

    row.addEventListener("mouseleave", () => {
        cards.forEach(clear => {
            clear.classList.remove("active", "inactive")

            const MainCarVideo = document.querySelector(".video-main-car")

            if (MainCarVideo) {
                MainCarVideo.pause()
                MainCarVideo.currentTime = 0
            }
        })
    })
})




// *********************     /////  car-cards flex-basis hover animation  /////     ********************





























// *********************     Main section scroll animation     ********************




const JourneySection = document.querySelector(".journey-section")

const DivText = document.querySelector(".div-text-hero-section1")

const body = document.querySelector("body")

const CarCardTextBlack = document.querySelector(".text-hero-section1")

const JourneyTextWhite = document.querySelector(".p-textjourney")


const JourneySectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {
            body.classList.remove("bg-white")
            body.classList.add("bg-black")
            

            JourneyTextWhite.classList.remove("color-black")
            JourneyTextWhite.classList.add("color-white")
            

            CarCardTextBlack.classList.remove("color-rgb139")
            CarCardTextBlack.classList.add("color-black")
        }
        else {
            body.classList.remove("bg-black")
            body.classList.add("bg-white")
            

            JourneyTextWhite.classList.remove("color-white")
            JourneyTextWhite.classList.add("color-black")


            CarCardTextBlack.classList.add("color-rgb139")
        }

    })
}, {
    threshold: 0.225
})

JourneySectionObserver.observe(JourneySection)




// *********************     /////  Main section scroll animation  /////     ********************





// *********************     /////  Main section  /////     ********************

















































// *********************     Discover section     ********************




const DiscoverSection = document.querySelector(".discover-section")

const DiscoverCar1 = document.querySelector(".discover-car-1")
const DiscoverCar2 = document.querySelector(".discover-car-2")
const DiscoverCar3 = document.querySelector(".discover-car-3")


const DiscoverSectionObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            setTimeout(() => {
                DiscoverCar1.classList.add("fade-in-is-visible")
            }, 200)

            setTimeout(() => {
                DiscoverCar2.classList.add("fade-in-is-visible")
            }, 350)

            setTimeout(() => {
                DiscoverCar3.classList.add("fade-in-is-visible")
            }, 500)

            obs.unobserve(entry.target)
        }

    })
}, {
    threshold: 0.5
})

DiscoverSectionObserver.observe(DiscoverSection)




// *********************     /////  Descover section  /////     ********************

















































// *********************     Footer     ********************




const ScrollUpDiv = document.querySelector(".div-scroll-up-parent")

ScrollUpDiv.addEventListener("click", ScrollUp)


function ScrollUp() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
}




// *********************     /////  Footer  /////     ********************

























