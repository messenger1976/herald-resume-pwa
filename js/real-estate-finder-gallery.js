(function () {
  var galleries = {
    frontend: [
      { src: "assets/images/real-estate-finder/frontend/home.png", label: "Homepage · Find Your Place" },
      { src: "assets/images/real-estate-finder/frontend/advanced-search.png", label: "Advanced Search · Filters & Amenities" },
      { src: "assets/images/real-estate-finder/frontend/for-sale.png", label: "For Sale · Grid View" },
      { src: "assets/images/real-estate-finder/frontend/for-sale-list.png", label: "For Sale · List View" },
      { src: "assets/images/real-estate-finder/frontend/for-rent.png", label: "For Rent / Lease Listings" },
      { src: "assets/images/real-estate-finder/frontend/property-detail.png", label: "Property Detail · Beach View Apartment" },
      { src: "assets/images/real-estate-finder/frontend/agents.png", label: "Agents / Realtor Directory" },
      { src: "assets/images/real-estate-finder/frontend/project-reviews.png", label: "Project Reviews · Map View" },
      { src: "assets/images/real-estate-finder/frontend/sign-in.png", label: "Agent Sign In" },
      { src: "assets/images/real-estate-finder/frontend/sign-up.png", label: "Agent Sign Up / Register" }
    ],
    backend: [
      { src: "assets/images/real-estate-finder/backend/admin-login.png", label: "Admin Login · Control Panel" },
      { src: "assets/images/real-estate-finder/backend/admin-dashboard.png", label: "Admin Dashboard · Property Analytics" },
      { src: "assets/images/real-estate-finder/backend/agent-dashboard.png", label: "Agent Dashboard · Inventory Overview" },
      { src: "assets/images/real-estate-finder/backend/all-estates.png", label: "All Estates · Listing Management" },
      { src: "assets/images/real-estate-finder/backend/create-estate.png", label: "Create New Estate · Listing Wizard" },
      { src: "assets/images/real-estate-finder/backend/edit-profile.png", label: "Edit Profile · Agent / Admin" }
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
