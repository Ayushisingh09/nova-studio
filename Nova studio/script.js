
// ===============================
// MOBILE NAVIGATION MENU
// ===============================

// Find the menu button
const menuBtn = document.getElementById("menuBtn");

// Find navigation links
const navLinks = document.getElementById("navLinks");

// Handle menu button click
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});



// ===============================
// CONTACT FORM - FORMSPREE
// ===============================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const submitButton = contactForm.querySelector("button[type='submit']");

    formMessage.textContent = "";

    // Required field validation
    if (!name || !email || !message) {
        formMessage.textContent = "Please fill in all required fields.";
        formMessage.style.color = "#ff6b6b";
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "#ff6b6b";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                Accept: "application/json"
            }
        });

        if (response.ok) {
            formMessage.textContent =
                "Thank you! Your project inquiry has been sent successfully.";

            formMessage.style.color = "#4ade80";
            contactForm.reset();

        } else {
            formMessage.textContent =
                "Unable to send your inquiry. Please try again.";

            formMessage.style.color = "#ff6b6b";
        }

    } catch (error) {
        formMessage.textContent =
            "Network error. Please check your internet connection.";

        formMessage.style.color = "#ff6b6b";

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Project Inquiry →";
    }
});


// ===============================
// DYNAMIC SERVICES
// ===============================

// Store all services
const services = [
    {
        title: "Web Development",
        description: "Modern and responsive websites."
    },
    {
        title: "UI/UX Design",
        description: "Beautiful and user-friendly designs."
    },
    {
        title: "Website Optimization",
        description: "Improve website speed and performance."
    }
];

// Find services container
const servicesContainer =
    document.getElementById("servicesContainer");

// Create service cards
services.forEach(function (service) {

    const card = document.createElement("article");

    card.innerHTML = `
        <h3>${service.title}</h3>
        <p>${service.description}</p>
    `;

    servicesContainer.appendChild(card);

});


// ===============================
// DYNAMIC PRICING
// ===============================

const plans = [
    {
        name: "Starter",
        price: 19,
        description: "Perfect for small websites."
    },
    {
        name: "Growth",
        price: 49,
        description: "Perfect for growing businesses."
    },
    {
        name: "Premium",
        price: 79,
        description: "Advanced digital solutions."
    }
];

// Find pricing container
const pricingContainer =
    document.getElementById("pricingContainer");

// Generate pricing cards
plans.forEach(function (plan) {

    const card = document.createElement("div");

    card.className = "pricing-card";

    card.innerHTML = `
        <h3>${plan.name}</h3>
        <div class="price">$${plan.price}</div>
<div class="price-inr">
    ≈ ₹${plan.price === 19 ? "1,761" : plan.price === 49 ? "4,541" : "7,321"}
</div>
        <p>${plan.description}</p>
       <button class="choose-plan-btn" data-plan="${plan.name}" data-price="${plan.price}">
    Choose Plan
</button>
    `;

    pricingContainer.appendChild(card);

});

// ===============================
// CHOOSE PLAN BUTTON
// ===============================

const choosePlanButtons = document.querySelectorAll(".choose-plan-btn");

choosePlanButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const planName = button.dataset.plan;
        const planPrice = button.dataset.price;

        const messageBox = document.getElementById("message");

        messageBox.value =
            "I am interested in the " +
            planName +
            " plan ($" +
            planPrice +
            "). Please share more details.";

        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ===============================
// DYNAMIC TESTIMONIALS
// ===============================

const testimonials = [
    {
        name: "Alex Johnson",
        role: "Startup Founder",
        review: "Nova Studio transformed our online presence. The website looks amazing!"
    },
    {
        name: "Sarah Williams",
        role: "Business Owner",
        review: "Great design, smooth experience and excellent attention to detail."
    },
    {
        name: "David Miller",
        role: "Entrepreneur",
        review: "A professional team that understands modern web design."
    }
];

const testimonialsContainer =
    document.getElementById("testimonialsContainer");

testimonials.forEach(function (testimonial) {
    const card = document.createElement("div");

    card.className = "testimonial-card";

    card.innerHTML = `
        <p>"${testimonial.review}"</p>
        <h3>${testimonial.name}</h3>
        <span>${testimonial.role}</span>
    `;

    testimonialsContainer.appendChild(card);
});

// ===============================
// DYNAMIC FAQ SECTION
// ===============================

const faqs = [
    {
        question: "How long does it take to build a website?",
        answer: "Most websites take 1-3 weeks depending on their complexity."
    },
    {
        question: "Do you provide website maintenance?",
        answer: "Yes, we provide ongoing maintenance and support."
    },
    {
        question: "Can I request custom features?",
        answer: "Absolutely! We can build custom features based on your requirements."
    },
    {
        question: "How can I get started?",
        answer: "Choose a pricing plan and contact us through our contact form."
    }
];

const faqContainer = document.getElementById("faqContainer");

faqs.forEach(function (faq) {
    const item = document.createElement("div");

    item.className = "faq-item";

    item.innerHTML = `
        <button class="faq-question">
            ${faq.question}
            <span>+</span>
        </button>
        <div class="faq-answer">
            <p>${faq.answer}</p>
        </div>
    `;

    const questionButton = item.querySelector(".faq-question");

    questionButton.addEventListener("click", function () {
        item.classList.toggle("active");

        const icon = questionButton.querySelector("span");

        icon.textContent = item.classList.contains("active") ? "−" : "+";
    });

    faqContainer.appendChild(item);
});


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
    "#services, #pricing, #testimonials, #faq, #about, #contact"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll(
    "#home, #services, #pricing, #testimonials, #faq, #about, #contact"
);

const navItems = document.querySelectorAll("#navLinks a");

const navObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                navItems.forEach(function (link) {
                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {
                        link.classList.add("active");
                    }
                });
            }
        });
    },
    {
        threshold: 0.3
    }
);

sections.forEach(function (section) {
    navObserver.observe(section);
});


// ===============================
// BACK TO TOP BUTTON
// ===============================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* ===== NOVA CINEMATIC INTRO ===== */

document.body.classList.add("intro-active");

window.addEventListener("load", function () {

    const logo = document.querySelector(".logo img");

    if (!logo) {
        document.body.classList.remove("intro-active");
        return;
    }

    const intro = document.createElement("div");
    intro.id = "novaIntro";

    const introImage = document.createElement("img");
    introImage.src = logo.src;
    introImage.alt = "NOVA Studio";

    intro.appendChild(introImage);
    document.body.appendChild(intro);

    setTimeout(function () {
        intro.remove();
        document.body.classList.remove("intro-active");
    }, 3200);

});


const currencySelect = document.getElementById("currency");
const budgetSelect = document.getElementById("budget");

const budgetOptions = {
    INR: [
        "Below ₹5,000",
        "₹5,000 - ₹10,000",
        "₹10,000 - ₹25,000",
        "₹25,000+",
        "Not Decided"
    ],
    USD: [
        "Below $50",
        "$50 - $100",
        "$100 - $250",
        "$250+",
        "Not Decided"
    ]
};

currencySelect.addEventListener("change", function () {
    const currency = this.value;

    budgetSelect.innerHTML = '<option value="" disabled selected hidden>Select Your Budget</option>';

    if (budgetOptions[currency]) {
        budgetOptions[currency].forEach(function (budget) {
            const option = document.createElement("option");
            option.value = budget;
            option.textContent = budget;
            budgetSelect.appendChild(option);
        });
    }
});


// =====================================
// NOVA STUDIO - LIVE PROJECT CALCULATOR
// =====================================

(function () {

    const projectType = document.getElementById("projectType");
    const complexitySelect = document.getElementById("projectComplexity");
    const pageCount = document.getElementById("pageCount");
    const currencySelect = document.getElementById("calculatorCurrency");
    const calculatorPrice = document.getElementById("calculatorPrice");
    const inquiryButton = document.getElementById("calculatorInquiry");
    const featureCheckboxes = document.querySelectorAll(".extra-feature");

    // Editable base pricing in INR
    const pricing = {
        website: 10000,
        landing: 5000,
        webapp: 25000,
        ecommerce: 20000
    };

    // Included pages for each service
    const includedPages = {
        website: 5,
        landing: 1,
        webapp: 5,
        ecommerce: 5
    };

    // Additional feature pricing in INR
    const featurePrices = {
        responsive: 0,
        seo: 1500,
        animation: 2000,
        cms: 3000,
        maintenance: 1000
    };
    const complexityMultipliers = {
    basic: 1,
    standard: 1.25,
    advanced: 1.5
};

    // Approximate conversion rate (editable)
    const INR_PER_USD = 85;

    function calculateProjectCost() {

        const selectedService = projectType.value;

        let pages = parseInt(pageCount.value, 10);

        if (isNaN(pages) || pages < 1) {
            pages = 1;
            pageCount.value = 1;
        }

        if (pages > 100) {
            pages = 100;
            pageCount.value = 100;
        }

        // Base service price
        let total = pricing[selectedService];

        // Additional page charges
        const extraPages = Math.max(
            0,
            pages - includedPages[selectedService]
        );

        total += extraPages * 1000;

        // Additional features
        featureCheckboxes.forEach(function (checkbox) {
            if (checkbox.checked) {
                total += featurePrices[checkbox.value] || 0;
            }
        });
// Apply project complexity
const multiplier = complexityMultipliers[complexitySelect.value] || 1;

const complexityAdjustment = total * (multiplier - 1);

total += complexityAdjustment;
        // Currency conversion
        const currency = currencySelect.value;

        const finalPrice = currency === "USD"
            ? total / INR_PER_USD
            : total;

        const formattedPrice = new Intl.NumberFormat(
            currency === "USD" ? "en-US" : "en-IN",
            {
                style: "currency",
                currency: currency,
                maximumFractionDigits: 0
            }
        ).format(finalPrice);

        calculatorPrice.textContent = formattedPrice;

// Price Breakdown
const baseAmount = pricing[selectedService];

const extraPageAmount = extraPages * 1000;

let featureAmount = 0;

featureCheckboxes.forEach(function (checkbox) {
    if (checkbox.checked) {
        featureAmount += featurePrices[checkbox.value] || 0;
    }
});

function formatPrice(amount) {
    const converted = currency === "USD"
        ? amount / INR_PER_USD
        : amount;

    return new Intl.NumberFormat(
        currency === "USD" ? "en-US" : "en-IN",
        {
            style: "currency",
            currency: currency,
            maximumFractionDigits: 0
        }
    ).format(converted);
}

document.getElementById("basePrice").textContent =
    formatPrice(baseAmount);

document.getElementById("pagePrice").textContent =
    formatPrice(extraPageAmount);

document.getElementById("featurePrice").textContent =
    formatPrice(featureAmount);

    document.getElementById("complexityPrice").textContent =
    formatPrice(complexityAdjustment);
document.getElementById("totalPrice").textContent =
    formattedPrice;

        return {
            total: total,
            currency: currency,
            formattedPrice: formattedPrice,
            service: selectedService,
            pages: pages
        };
    }

    // Update estimate whenever an option changes
    projectType.addEventListener("change", calculateProjectCost);
    complexitySelect.addEventListener("change", calculateProjectCost);
    pageCount.addEventListener("input", calculateProjectCost);
    currencySelect.addEventListener("change", calculateProjectCost);

    featureCheckboxes.forEach(function (checkbox) {
        checkbox.addEventListener("change", calculateProjectCost);
    });

    // Send calculator details to contact form
    inquiryButton.addEventListener("click", function () {

        const result = calculateProjectCost();

        const messageBox = document.getElementById("message");

        const serviceNames = {
            website: "Business Website",
            landing: "Landing Page",
            webapp: "Web Application",
            ecommerce: "E-commerce Website"
        };
        const complexityNames = {
    basic: "Basic",
    standard: "Standard",
    advanced: "Advanced"
};

const selectedComplexity =
    complexityNames[complexitySelect.value] || "Standard";

        const selectedFeatures = [];

        featureCheckboxes.forEach(function (checkbox) {
            if (checkbox.checked) {
                selectedFeatures.push(checkbox.parentElement.textContent.trim());
            }
        });

        const inquiryMessage =
            "Hello NOVA Studio!\n\n" +
            "I am interested in a project.\n\n" +
            "Project Type: " + serviceNames[result.service] + "\n" +
            "Project Complexity: " + selectedComplexity + "\n" +
            "Number of Pages: " + result.pages + "\n" +
            "Additional Features: " +
            (selectedFeatures.length ? selectedFeatures.join(", ") : "None") + "\n" +
            "Estimated Cost: " + result.formattedPrice + "\n\n" +
            "Please contact me with more details.";

        messageBox.value = inquiryMessage;

        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });

    });

    // Initial calculation
    calculateProjectCost();

})();
