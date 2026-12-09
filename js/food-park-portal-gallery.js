(function () {
  var galleries = {
    frontend: [
      { src: "assets/images/food-park-portal/frontend/home.png", label: "Home · Discover & Order" },
      { src: "assets/images/food-park-portal/frontend/restaurant.png", label: "Restaurant Store · Eulie's Food Hauz" },
      { src: "assets/images/food-park-portal/frontend/menu.png", label: "Daily Menu & Pre-order" },
      { src: "assets/images/food-park-portal/frontend/cart.png", label: "Shopping Cart" },
      { src: "assets/images/food-park-portal/frontend/checkout-signin.png", label: "Checkout · Sign In to Continue" },
      { src: "assets/images/food-park-portal/frontend/checkout.png", label: "Complete Your Order" },
      { src: "assets/images/food-park-portal/frontend/account.png", label: "Welcome Back · Register / Sign In" },
      { src: "assets/images/food-park-portal/frontend/partner.png", label: "Partner Signup · Register Restaurant" },
      { src: "assets/images/food-park-portal/frontend/contact.png", label: "Contact Us" }
    ],
    backend: [
      { src: "assets/images/food-park-portal/backend/admin-login.jpg", label: "Admin Sign-In" },
      { src: "assets/images/food-park-portal/backend/dashboard.png", label: "Portal Dashboard · Analytics" },
      { src: "assets/images/food-park-portal/backend/sidebar.png", label: "Admin Sidebar Navigation" },
      { src: "assets/images/food-park-portal/backend/business-accounts.png", label: "Business Account Listing" },
      { src: "assets/images/food-park-portal/backend/edit-business.png", label: "Edit Business Account" },
      { src: "assets/images/food-park-portal/backend/food-items.png", label: "Food Items Listing" },
      { src: "assets/images/food-park-portal/backend/edit-item.png", label: "Edit Food Item" },
      { src: "assets/images/food-park-portal/backend/store-cms.png", label: "Store Page CMS" },
      { src: "assets/images/food-park-portal/backend/users-roles.png", label: "Users & Roles" },
      { src: "assets/images/food-park-portal/backend/profile.png", label: "My Profile" }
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
