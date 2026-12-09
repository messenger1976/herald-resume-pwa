(function () {
  var galleries = {
    frontend: [
      { src: "assets/images/pickleball-portal/frontend/home.png", label: "Home · Find & Book Courts" },
      { src: "assets/images/pickleball-portal/frontend/venue.png", label: "Venue · Bohol Pickleball Club" },
      { src: "assets/images/pickleball-portal/frontend/bookings.png", label: "My Bookings" },
      { src: "assets/images/pickleball-portal/frontend/partner.png", label: "Partner Signup · Register Venue" },
      { src: "assets/images/pickleball-portal/frontend/contact.png", label: "Contact / Support" },
      { src: "assets/images/pickleball-portal/frontend/account.png", label: "Welcome Back · Register / Sign In" }
    ],
    backend: [
      { src: "assets/images/pickleball-portal/backend/admin-login.jpg", label: "Venue Admin Sign-In" },
      { src: "assets/images/pickleball-portal/backend/dashboard.png", label: "Portal Analytics Dashboard" },
      { src: "assets/images/pickleball-portal/backend/business-accounts.png", label: "Business Accounts Listing" },
      { src: "assets/images/pickleball-portal/backend/courts.png", label: "Courts Management" },
      { src: "assets/images/pickleball-portal/backend/availability.png", label: "Court Availability · Hours" },
      { src: "assets/images/pickleball-portal/backend/bookings.png", label: "Bookings Management" },
      { src: "assets/images/pickleball-portal/backend/coaches.png", label: "Coaches & Lessons" },
      { src: "assets/images/pickleball-portal/backend/memberships.png", label: "Membership Plans" },
      { src: "assets/images/pickleball-portal/backend/chat.png", label: "Player Chat Inbox" },
      { src: "assets/images/pickleball-portal/backend/venue-cms.png", label: "Venue Page CMS" },
      { src: "assets/images/pickleball-portal/backend/paymongo.png", label: "PayMongo Setup" },
      { src: "assets/images/pickleball-portal/backend/subscription.png", label: "Partner Subscription Settings" },
      { src: "assets/images/pickleball-portal/backend/profile.png", label: "My Profile" }
    ]
  };

  var state = {
    frontend: 0,
    backend: 0,
    lightboxSection: "frontend"
  };

  function shots(section) {
    return galleries[section] || [];
  }

  function setMain(section, index) {
    var list = shots(section);
    if (!list.length || index < 0 || index >= list.length) {
      return;
    }
    state[section] = index;
    var shot = list[index];
    $("#" + section + "Main").attr("src", shot.src).attr("alt", shot.label);
    $("#" + section + "Caption").text(shot.label);
    $("#" + section + "Thumbs .gallery-thumb").removeClass("is-active");
    $("#" + section + "Thumbs .gallery-thumb").eq(index).addClass("is-active");
  }

  function buildThumbs(section) {
    var html = shots(section).map(function (shot, index) {
      return (
        '<button type="button" class="gallery-thumb' + (index === 0 ? " is-active" : "") + '" data-section="' + section + '" data-index="' + index + '" role="listitem" aria-label="' + shot.label + '">' +
          '<img src="' + shot.src + '" alt="' + shot.label + '" loading="lazy">' +
          '<span class="gallery-thumb-label">' + shot.label + "</span>" +
        "</button>"
      );
    }).join("");
    $("#" + section + "Thumbs").html(html);
  }

  function openLightbox(section) {
    state.lightboxSection = section;
    var list = shots(section);
    var shot = list[state[section]];
    if (!shot) {
      return;
    }
    $("#lightboxImage").attr("src", shot.src).attr("alt", shot.label);
    $("#galleryLightbox").removeClass("d-none").attr("aria-hidden", "false");
    $("body").addClass("gallery-lock");
  }

  function closeLightbox() {
    $("#galleryLightbox").addClass("d-none").attr("aria-hidden", "true");
    $("body").removeClass("gallery-lock");
  }

  function initSection(section) {
    if (!$("#" + section + "Main").length) {
      return;
    }

    var list = shots(section);
    if (!list.length) {
      $("#" + section + "Pending").removeClass("d-none");
      $("#" + section + "Gallery").addClass("d-none");
      return;
    }

    $("#" + section + "Pending").addClass("d-none");
    $("#" + section + "Gallery").removeClass("d-none");
    buildThumbs(section);
    setMain(section, 0);

    $("#" + section + "Thumbs").on("click", ".gallery-thumb", function () {
      setMain(section, Number($(this).data("index")));
    });

    $("#" + section + "Main").on("click", function () {
      openLightbox(section);
    });
  }

  $(function () {
    initSection("frontend");
    initSection("backend");

    $("#lightboxClose").on("click", closeLightbox);

    $("#galleryLightbox").on("click", function (event) {
      if (event.target === this) {
        closeLightbox();
      }
    });

    $(document).on("keydown", function (event) {
      if ($("#galleryLightbox").hasClass("d-none")) {
        return;
      }
      var section = state.lightboxSection;
      var list = shots(section);
      if (!list.length) {
        return;
      }
      if (event.key === "Escape") {
        closeLightbox();
      }
      if (event.key === "ArrowRight") {
        setMain(section, (state[section] + 1) % list.length);
        openLightbox(section);
      }
      if (event.key === "ArrowLeft") {
        setMain(section, (state[section] - 1 + list.length) % list.length);
        openLightbox(section);
      }
    });
  });
})();
