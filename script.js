/**
 * =========================================================================
 * NOVAMIND AI — CENTRAL ENGINE ARCHITECTURE INTERACTION MODULE (VERSION 3.0)
 * Reconstructed: Pure Vanilla JavaScript (ES6 Code Blocks Structure)
 * =========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // Cache System Global DOM Node Pointer Selectors Matrix
  const domCache = {
    loader: document.getElementById("loader-screen"),
    header: document.getElementById("header-sticky"),
    navMenu: document.getElementById("nav-menu"),
    navToggle: document.getElementById("mobile-nav-toggle"),
    themeBtn: document.getElementById("theme-switcher"),
    themeIcon: document.querySelector(".theme-icon-slot"),
    progressFill: document.getElementById("reading-progress-fill"),
    scrollTopBtn: document.getElementById("scroll-to-top-btn"),
    typewriterTarget: document.getElementById("typewriter-text-target"),
    tipTarget: document.getElementById("dynamic-tip-target"),
    faqSearch: document.getElementById("faq-search-input"),
    faqCards: document.querySelectorAll(".faq-wrapper-card"),
    contactForm: document.getElementById("contact-portal-form"),
    newsletterForm: document.getElementById("newsletter-form"),
    copyrightYear: document.getElementById("copyright-year-target"),
    revealSections: document.querySelectorAll(".scroll-reveal"),
    counterElements: document.querySelectorAll(".counter-trigger"),
    navLinks: document.querySelectorAll(".nav-link-item")
  };

  /* ==========================================
   * 1. ENVIRONMENT LOAD OVERLAY CONTROLLER
   * ========================================== */
  (() => {
    if (domCache.loader) {
      window.addEventListener("load", () => {
        domCache.loader.classList.add("fade-out");
      });
      // Safety network sync backup timeout trigger
      setTimeout(() => {
        domCache.loader.classList.add("fade-out");
      }, 2500);
    }
  })();

  /* ==========================================
   * 2. RESPONSIVE MOBILE NAVIGATION CONTROLLER
   * ========================================== */
  (() => {
    if (!domCache.navToggle || !domCache.navMenu) return;

    const toggleMobileNavigationMenu = () => {
      const isExpandedState = domCache.navToggle.getAttribute("aria-expanded") === "true";
      domCache.navToggle.setAttribute("aria-expanded", !isExpandedState);
      domCache.navToggle.classList.toggle("is-active-menu-bar");
      domCache.navMenu.classList.toggle("is-mobile-expanded-visible");
    };

    domCache.navToggle.addEventListener("click", toggleMobileNavigationMenu);

    // Structural closure mechanism if anchor targets register inside active menus
    domCache.navMenu.addEventListener("click", (event) => {
      if (event.target.classList.contains("nav-link-item")) {
        domCache.navToggle.setAttribute("aria-expanded", "false");
        domCache.navToggle.classList.remove("is-active-menu-bar");
        domCache.navMenu.classList.remove("is-mobile-expanded-visible");
      }
    });
  })();

  /* ==========================================
   * 3. THEME MANAGEMENT MATRIX (LOCAL STORAGE REPO)
   * ========================================== */
  (() => {
    if (!domCache.themeBtn || !domCache.themeIcon) return;

    const syncThemeInterfaceProfile = (themeValueProfile) => {
      document.documentElement.setAttribute("data-theme", themeValueProfile);
      domCache.themeIcon.textContent = themeValueProfile === "dark" ? "☀️" : "🌙";
      localStorage.setItem("novamind-theme-preference", themeValueProfile);
    };

    // Initialize state mapping discovery check routines
    const savedThemeProfileStore = localStorage.getItem("novamind-theme-preference");
    const structuralSystemDefaultDarkCheck = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    let resolvedActiveThemeProfile = "light";
    if (savedThemeProfileStore) {
      resolvedActiveThemeProfile = savedThemeProfileStore;
    } else if (structuralSystemDefaultDarkCheck) {
      resolvedActiveThemeProfile = "dark";
    }

    syncThemeInterfaceProfile(resolvedActiveThemeProfile);

    domCache.themeBtn.addEventListener("click", () => {
      const currentActiveProfileAttribute = document.documentElement.getAttribute("data-theme");
      const targetProfileIdentityValue = currentActiveProfileAttribute === "dark" ? "light" : "dark";
      syncThemeInterfaceProfile(targetProfileIdentityValue);
    });
  })();

  /* ==========================================
   * 4. SCROLL INTERACTION SUITE (STICKY, PROGRESS, TOP BUTTON)
   * ========================================== */
  (() => {
    const handleScrollOrchestrationPipeline = () => {
      const scrollPixelsVerticalOffset = window.scrollY;
      const documentHeightCalculatedVal = document.documentElement.scrollHeight - window.innerHeight;
      
      // A. Sticky Shrink Header Toggle Logic
      if (domCache.header) {
        if (scrollPixelsVerticalOffset > 40) {
          domCache.header.classList.add("is-sticky");
        } else {
          domCache.header.classList.remove("is-sticky");
        }
      }

      // B. Reading Progress Calculation
      if (domCache.progressFill && documentHeightCalculatedVal > 0) {
        const structuralViewportPercentage = (scrollPixelsVerticalOffset / documentHeightCalculatedVal) * 100;
        domCache.progressFill.style.width = `${structuralViewportPercentage}%`;
      }

      // C. Scroll-To-Top Dynamic Visibility Verification
      if (domCache.scrollTopBtn) {
        if (scrollPixelsVerticalOffset > 500) {
          domCache.scrollTopBtn.classList.add("is-visible-active");
        } else {
          domCache.scrollTopBtn.classList.remove("is-visible-active");
        }
      }
    };

    window.addEventListener("scroll", handleScrollOrchestrationPipeline, { passive: true });

    if (domCache.scrollTopBtn) {
      domCache.scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  })();

  /* ==========================================
   * 5. SMOOTH NAVIGATION TRANSITIONS & SPATIAL SPY OBSERVATION
   * ========================================== */
  (() => {
    // A. Smooth Scrolling Interceptor Pipeline Architecture
    document.querySelectorAll('a[href^="#"]').forEach(anchorLinkElement => {
      anchorLinkElement.addEventListener("click", function(event) {
        const attributeTargetValueAnchor = this.getAttribute("href");
        if (attributeTargetValueAnchor === "#") return;
        
        const resolvedElementTargetNode = document.querySelector(attributeTargetValueAnchor);
        if (resolvedElementTargetNode) {
          event.preventDefault();
          const targetSpacingTopClearance = resolvedElementTargetNode.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: targetSpacingTopClearance, behavior: "smooth" });
        }
      });
    });

    // B. Spatial Navigation Spy Observation Module Framework
    if (domCache.navLinks.length > 0) {
      const activeObserverOptionsConfiguration = { root: null, rootMargin: "-40% 0px -50% 0px", threshold: 0 };
      
      const spySectionObserver = new IntersectionObserver((entriesArray) => {
        entriesArray.forEach(entryNodeItem => {
          if (entryNodeItem.isIntersecting) {
            const entryTargetElementIdString = entryNodeItem.target.getAttribute("id");
            domCache.navLinks.forEach(navAnchorElement => {
              if (navAnchorElement.getAttribute("href") === `#${entryTargetElementIdString}`) {
                navAnchorElement.classList.add("is-active-section-link");
              } else {
                navAnchorElement.classList.remove("is-active-section-link");
              }
            });
          }
        });
      }, activeObserverOptionsConfiguration);

      document.querySelectorAll("section[id]").forEach(sectionNode => spySectionObserver.observe(sectionNode));
    }
  })();

  /* ==========================================
   * 6. INTENSE INTERSECTION OBSERVER FRAMEWORKS (REVEALS & COUNTERS)
   * ========================================== */
  (() => {
    // A. Global Component Section Reveals Logic Loop
    if (domCache.revealSections.length > 0) {
      const standardRevealMatrixConfigurationOptions = { root: null, threshold: 0.1, rootMargin: "0px 0px -40px 0px" };
      const systemLayoutRevealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible-active");
            observer.unobserve(entry.target);
          }
        });
      }, standardRevealMatrixConfigurationOptions);

      domCache.revealSections.forEach(section => systemLayoutRevealObserver.observe(section));
    }

    // B. Accelerated Metric Statistics Incremental Animate Up Counter Logic Loop
    if (domCache.counterElements.length > 0) {
      const runCounterNumericalAnimation = (targetCounterNode) => {
        const terminalNumericalLimit = parseInt(targetCounterNode.getAttribute("data-target-value"), 10);
        const appendStringSuffix = targetCounterNode.getAttribute("data-suffix") || "";
        const numericalIntervalDuration = 1500; // Complete operations limit within 1.5s
        const frameTicksRatePerSecond = 60;
        const totalCalculatedTicksLimit = (numericalIntervalDuration / 1000) * frameTicksRatePerSecond;
        const stepIncrementValueValue = Math.ceil(terminalNumericalLimit / totalCalculatedTicksLimit);
        
        let baselineCurrentValueTrack = 0;
        let activeFrameTickCounter = 0;

        const performTickUpCalculation = () => {
          activeFrameTickCounter++;
          baselineCurrentValueTrack += stepIncrementValueValue;

          if (baselineCurrentValueTrack >= terminalNumericalLimit || activeFrameTickCounter >= totalCalculatedTicksLimit) {
            targetCounterNode.textContent = terminalNumericalLimit.toLocaleString() + appendStringSuffix;
          } else {
            targetCounterNode.textContent = baselineCurrentValueTrack.toLocaleString() + appendStringSuffix;
            requestAnimationFrame(performTickUpCalculation);
          }
        };

        requestAnimationFrame(performTickUpCalculation);
      };

      const quantitativeMetricCounterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            runCounterNumericalAnimation(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      domCache.counterElements.forEach(counter => quantitativeMetricCounterObserver.observe(counter));
    }
  })();

  /* ==========================================
   * 7. JAVASCRIPT EXCLUSIVE CUSTOM ACCORDIONS
   * ========================================== */
  (() => {
    const accordionGroupRoot = document.getElementById("accordion-root-group");
    if (!accordionGroupRoot) return;

    accordionGroupRoot.addEventListener("click", (event) => {
      const clickedHeaderButton = event.target.closest(".accordion-header");
      if (!clickedHeaderButton) return;

      const contextualWrapperCard = clickedHeaderButton.closest(".faq-wrapper-card");
      const structuralPanelContentElement = contextualWrapperCard.querySelector(".accordion-panel-content");
      const currentExpansionStatusNode = clickedHeaderButton.getAttribute("aria-expanded") === "true";

      // Structural exclusivity rule control loops logic (Close other expanded siblings)
      document.querySelectorAll(".faq-wrapper-card").forEach(siblingCard => {
        if (siblingCard !== contextualWrapperCard && siblingCard.classList.contains("is-expanded-node")) {
          siblingCard.classList.remove("is-expanded-node");
          siblingCard.querySelector(".accordion-header").setAttribute("aria-expanded", "false");
          siblingCard.querySelector(".accordion-panel-content").style.maxHeight = null;
          siblingCard.querySelector(".accordion-panel-content").setAttribute("aria-hidden", "true");
        }
      });

      // Execute primary targeting updates toggle loop rules properties
      if (currentExpansionStatusNode) {
        clickedHeaderButton.setAttribute("aria-expanded", "false");
        contextualWrapperCard.classList.remove("is-expanded-node");
        structuralPanelContentElement.style.maxHeight = null;
        structuralPanelContentElement.setAttribute("aria-hidden", "true");
      } else {
        clickedHeaderButton.setAttribute("aria-expanded", "true");
        contextualWrapperCard.classList.add("is-expanded-node");
        structuralPanelContentElement.style.maxHeight = structuralPanelContentElement.scrollHeight + "px";
        structuralPanelContentElement.setAttribute("aria-hidden", "false");
      }
    });
  })();

  /* ==========================================
   * 8. FAQ REAL-TIME CLIENT FILTER MATRIX SEARCH ENGINE
   * ========================================== */
  (() => {
    if (!domCache.faqSearch || domCache.faqCards.length === 0) return;

    domCache.faqSearch.addEventListener("input", (event) => {
      const userCleanSearchStringQuery = event.target.value.toLowerCase().trim();

      domCache.faqCards.forEach(faqCardNodeItem => {
        const searchDatasetKeyTermsValue = faqCardNodeItem.getAttribute("data-search-terms").toLowerCase();
        const headerTextContentValue = faqCardNodeItem.querySelector(".accordion-header").textContent.toLowerCase();
        
        if (searchDatasetKeyTermsValue.includes(userCleanSearchStringQuery) || headerTextContentValue.includes(userCleanSearchStringQuery)) {
          faqCardNodeItem.style.display = "block";
          faqCardNodeItem.style.opacity = "1";
          faqCardNodeItem.style.transform = "scale(1)";
        } else {
          faqCardNodeItem.style.display = "none";
          faqCardNodeItem.style.opacity = "0";
          faqCardNodeItem.style.transform = "scale(0.98)";
        }
      });
    });
  })();

  /* ==========================================
   * 9. FORM VALIDATION PIPELINE ARCHITECTURE (INPUT PORTALS)
   * ========================================== */
  (() => {
    const regularExpressionEmailValidatorRule = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const applyInputNodeStateValidationEffects = (inputNode, feedbackSpan, messageTextString, isValidState) => {
      if (isValidState) {
        inputNode.classList.remove("is-invalid-input-node");
        inputNode.classList.add("is-valid-input-node");
        feedbackSpan.textContent = "";
      } else {
        inputNode.classList.remove("is-valid-input-node");
        inputNode.classList.add("is-invalid-input-node");
        feedbackSpan.textContent = messageTextString;
      }
      return isValidState;
    };

    // A. Contact Support Portal Validation Module Logic
    if (domCache.contactForm) {
      const fields = {
        name: { input: document.getElementById("contact-name"), err: document.getElementById("name-error-log") },
        email: { input: document.getElementById("contact-email"), err: document.getElementById("email-error-log") },
        msg: { input: document.getElementById("contact-message"), err: document.getElementById("message-error-log") },
        toast: document.getElementById("contact-global-status-toast")
      };

      const validateNameNodeField = () => applyInputNodeStateValidationEffects(fields.name.input, fields.name.err, "Identification entry missing context values.", fields.name.input.value.trim().length >= 2);
      const validateEmailNodeField = () => applyInputNodeStateValidationEffects(fields.email.input, fields.email.err, "Communication address coordinates structurally invalid.", regularExpressionEmailValidatorRule.test(fields.email.input.value.trim()));
      const validateMessageNodeField = () => applyInputNodeStateValidationEffects(fields.msg.input, fields.msg.err, "Payload parameters require deeper descriptive metrics context data.", fields.msg.input.value.trim().length >= 10);

      // Real-Time Interaction Event Bindings
      fields.name.input.addEventListener("input", validateNameNodeField);
      fields.email.input.addEventListener("input", validateEmailNodeField);
      fields.msg.input.addEventListener("input", validateMessageNodeField);

      domCache.contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        
        const isNameValid = validateNameNodeField();
        const isEmailValid = validateEmailNodeField();
        const isMsgValid = validateMessageNodeField();

        if (isNameValid && isEmailValid && isMsgValid) {
          fields.toast.className = "form-feedback-toast toast-success-state";
          fields.toast.textContent = "✓ Transmission log synchronized. Specialists notified.";
          domCache.contactForm.reset();
          
          document.querySelectorAll(".form-input-node").forEach(node => node.classList.remove("is-valid-input-node"));
          setTimeout(() => { fields.toast.style.display = "none"; }, 4500);
        } else {
          fields.toast.className = "form-feedback-toast toast-error-state";
          fields.toast.textContent = "✕ Transmission blocks isolated. Re-verify structural parameter field data outputs.";
        }
      });
    }

    // B. Newsletter Distribution Capture Verification Interface Logic Pipeline
    if (domCache.newsletterForm) {
      const newsInputNode = document.getElementById("newsletter-email");
      const newsErrorNode = document.getElementById("newsletter-error-log");
      const newsToastNode = document.getElementById("newsletter-toast-success");

      const validateNewsletterEmailField = () => applyInputNodeStateValidationEffects(newsInputNode, newsErrorNode, "Email coordinates missing validity metrics structure rules.", regularExpressionEmailValidatorRule.test(newsInputNode.value.trim()));
      newsInputNode.addEventListener("input", validateNewsletterEmailField);

      domCache.newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (validateNewsletterEmailField()) {
          newsToastNode.className = "form-feedback-toast toast-success-state";
          newsToastNode.textContent = "✓ Synchronization pipeline live. Weekly logs initialized.";
          domCache.newsletterForm.reset();
          newsInputNode.classList.remove("is-valid-input-node");
          setTimeout(() => { newsToastNode.style.display = "none"; }, 4000);
        }
      });
    }
  })();

  /* ==========================================
   * 10. PREMIUM OPTIONAL ADVANCED UTILITY FEATURES BONUS
   * ========================================== */
  (() => {
    // FEATURE A: Typographic Typewriter Replication Simulation Algorithm
    if (domCache.typewriterTarget) {
      const typographicStringDataArrays = ["Your Second Mind for Better Thinking.", "Connect Knowledge.", "Discover Synthesized Latent Insights."];
      let activeStringArrayIndex = 0;
      let activeCharacterStringIndex = 0;
      let isDeletingActiveState = false;

      const processTypewriterSimulationTickLoop = () => {
        const currentCompleteTargetStringValue = typographicStringDataArrays[activeStringArrayIndex];
        
        if (isDeletingActiveState) {
          domCache.typewriterTarget.textContent = currentCompleteTargetStringValue.substring(0, activeCharacterStringIndex - 1);
          activeCharacterStringIndex--;
        } else {
          domCache.typewriterTarget.textContent = currentCompleteTargetStringValue.substring(0, activeCharacterStringIndex + 1);
          activeCharacterStringIndex++;
        }

        let calculatedTickRateSpeedValue = isDeletingActiveState ? 35 : 75;

        if (!isDeletingActiveState && activeCharacterStringIndex === currentCompleteTargetStringValue.length) {
          calculatedTickRateSpeedValue = 2000; // Hold full text look state duration limit metric
          isDeletingActiveState = true;
        } else if (isDeletingActiveState && activeCharacterStringIndex === 0) {
          isDeletingActiveState = false;
          activeStringArrayIndex = (activeStringArrayIndex + 1) % typographicStringDataArrays.length;
          calculatedTickRateSpeedValue = 400;
        }

        setTimeout(processTypewriterSimulationTickLoop, calculatedTickRateSpeedValue);
      };

      processTypewriterSimulationTickLoop();
    }

    // FEATURE B: Spatial Knowledge Tip Strategy Rotation Array
    if (domCache.tipTarget) {
      const spatialStrategyTipsArrayCollection = [
        "Bi-directional linking replicates synapse network recall paradigms perfectly.",
        "To maximize focus, avoid nesting deeper than three tiers down in directories.",
        "Isolate text notes via semantic meta descriptive structures over strict absolute hierarchies.",
        "Daily log brain dumps clear working memory structures for intense technical production sessions."
      ];
      const randomizedTipIdentityIndex = Math.floor(Math.random() * spatialStrategyTipsArrayCollection.length);
      domCache.tipTarget.textContent = spatialStrategyTipsArrayCollection[randomizedTipIdentityIndex];
    }

    // FEATURE C: Clipboard Management Actions Copy Portal Button Interface Control
    document.querySelectorAll(".btn-copy-code").forEach(copyTriggerButtonNode => {
      copyTriggerButtonNode.addEventListener("click", function() {
        const targetStringExtractValue = this.getAttribute("data-clipboard-text");
        navigator.clipboard.writeText(targetStringExtractValue).then(() => {
          const originalButtonTextCache = this.textContent;
          this.textContent = "✓ Text Content Secured";
          this.style.color = "var(--color-accent-2)";
          setTimeout(() => {
            this.textContent = originalButtonTextCache;
            this.style.color = "var(--color-text-secondary)";
          }, 2000);
        });
      });
    });

    // FEATURE D: Pure Native Pointer UI Ripple Click Generation Pipeline Trigger Logic
    document.querySelectorAll(".ripple-trigger").forEach(rippleTargetElementNode => {
      rippleTargetElementNode.addEventListener("click", function(event) {
        const rippleWaveElementNodeInstance = document.createElement("span");
        rippleWaveElementNodeInstance.classList.add("ripple-wave-element");
        
        const elementalBoundaryBoundingRect = this.getBoundingClientRect();
        const computedDiameterSizeDimensionValue = Math.max(elementalBoundaryBoundingRect.width, elementalBoundaryBoundingRect.height);
        
        rippleWaveElementNodeInstance.style.width = rippleWaveElementNodeInstance.style.height = `${computedDiameterSizeDimensionValue}px`;
        rippleWaveElementNodeInstance.style.left = `${event.clientX - elementalBoundaryBoundingRect.left - (computedDiameterSizeDimensionValue / 2)}px`;
        rippleWaveElementNodeInstance.style.top = `${event.clientY - elementalBoundaryBoundingRect.top - (computedDiameterSizeDimensionValue / 2)}px`;
        
        this.appendChild(rippleWaveElementNodeInstance);
        rippleWaveElementNodeInstance.addEventListener("animationend", () => { rippleWaveElementNodeInstance.remove(); });
      });
    });
  })();

  /* ==========================================
   * 11. TIMESTAMPS SYNC CLOCK CONTROLLERS
   * ========================================== */
  (() => {
    if (domCache.copyrightYear) {
      domCache.copyrightYear.textContent = new Date().getFullYear().toString();
    }
  })();
});