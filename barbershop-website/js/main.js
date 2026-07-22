// Dom Elements
const yearEl = document.getElementById("year");
const mobileMenu = document.getElementById("mobileMenu");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

const ctaBtn = document.getElementById("ctaBtn");
const heading = document.getElementById("heroHeading");
const callBtn = document.getElementById("callBtn");
const phoneLink = document.getElementById("phoneLink");
const featureGrid = document.getElementById("featureGrid");

// upadate footer year

const navLinks = [
    {
        label: "Home",
        href: "#hero"
    },
    {
        label: "Services",
        href: "#features"
    },
    {
        label: "Book",
        href: "#cta"
    },
    {
        label: "Contact",
        href: "#footer"
    }
];

const services = [
    {
        title: "Classic Haircut",
        text: "Timeless cuts with modern precision tailored for your style.",
        image: "assets/images/feature-1.jpg"
    },
    {
        title: "Beard Trim",
        text: "Shape and line-up your beard for a clean, sharp finish.",
        image: "assets/images/feature-2.jpg"
    },
    {
        title: "Staight Razor Shave",
        text: "Hot towel treatment with a smooth shave.",
        image: "assets/images/feature-3.jpg"
    },  
];

// create a function that renders our links to our nav tag and mobileNav tag

const renderNavigation = () => {
    console.log("Render Navigation is being called");

    try{
    // desktop Nav

    if(!nav){
        throw new Error("Naviation element is missing")
    }

    if(!mobileMenu){
        throw new Error("Mobile menu missing")
    }
    if (nav){
        const navHTML = navLinks.map(link => {
            return `
                <a href="${link.href}" class="nav-link">
                    ${link.label}
                </a>
            
            `;
        }).join("");
        nav.innerHTML = navHTML;
    };

    // do the same for the mobile menu
    if (!mobileMenu){
        const mobileHTML = navLinks.map(link => {
            return `
                <a href="${link.href}" class="mobile-link">
                    ${link.label}
                </a>

            `;
        }).join("");
        mobileMenu.innerHTML = mobileHTML;
    };

}catch(error){

    console.log(error)
    
}
};


// create a function that renders our features to the featureGrid
const renderFeatures = () => {

    if(!featureGrid) return;

    //map --> creates a new array --> loops through array runs the elements through a function
    const cardsHTML = services.map(service => {
        return `
            <article class="feature-card">
                <img src="${service.image}" alt="${service.title}" class="feature-img" />
                <h3 class="feature-title"${service.title}</h3>
                <p class="feature-text">
                    ${service.text}
                </p>
            </article>

        `               
    }).join("");
    featureGrid.innerHTML = cardsHTML;
};
renderFeatures();

// update footer year

const setCurrentYear = () => {
    const now = new Date();
    yearEl.textContent = now.getFullYear();
};

setCurrentYear();


// Toggle mobile menu open/close
let isMenuOpen = false;

const toggleMobileMenu = () => {
    if(!mobileMenu) return;

    if(isMenuOpen === false) {
        mobileMenu.classList.add("is-open");
        isMenuOpen = true;
    }else{
        mobileMenu.classList.remove("is-open");
        isMenuOpen = false;
    };

};

// Close mobile menu when a link is clicked
const closedMobileMenu = () => {
    if(!mobileMenu) return;
    mobileMenu.classList.remove("is-open");
    isMenuOpen = false;
};


const updateHeadingText = (newText) => {
    if(!heading) return;
    heading.textContent = newText;
};




// event Listener

// Hamburger menu toggle
if(menuBtn){
    menuBtn.addEventListener("click", () => toggleMobileMenu())
};

// Close mobile menu when a mobile link is clicked
if(mobileMenu) {
    mobileMenu.addEventListener("click", (event) => {
        // if they clicked on <a> tag, close the menu

        if(event.target.tagName === "A"){
            closedMobileMenu();
        };
        
    });
};


//cta button: "Book Now"

if(ctaBtn){
    ctaBtn.addEventListener("click", () => {
        // create a function that update the heading
        updateHeadingText("Booking coming soon.... - great choice!");
    });
};



// create an eventlistener
if(callBtn){
    callBtn.addEventListener("click", () => {
        if(phoneLink){
            //update the header with the phoneNumber is phoneLink when the callBtn is pressed
            updateHeadingText("Call us at " + phoneLink.textContent);
        }else{
            updateHeadingText("Call feature is coming soon!")
        };

    });
};


