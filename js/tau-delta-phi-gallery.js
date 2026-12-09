(function () {
  var galleries = {
    frontend: [
      { src: "assets/images/tau-delta-phi/frontend/home.png", label: "Homepage · Hero & Brotherhood" },
      { src: "assets/images/tau-delta-phi/frontend/about.png", label: "About · Fraternity Overview" },
      { src: "assets/images/tau-delta-phi/frontend/history.png", label: "History · Established 1910" },
      { src: "assets/images/tau-delta-phi/frontend/chapters.png", label: "Chapters Directory" },
      { src: "assets/images/tau-delta-phi/frontend/officers.png", label: "National Officers" },
      { src: "assets/images/tau-delta-phi/frontend/news.png", label: "News & Events" },
      { src: "assets/images/tau-delta-phi/frontend/gallery.png", label: "Gallery" },
      { src: "assets/images/tau-delta-phi/frontend/members.png", label: "Members Directory" },
      { src: "assets/images/tau-delta-phi/frontend/member-profile.png", label: "Member Profile" },
      { src: "assets/images/tau-delta-phi/frontend/contact.png", label: "Contact" },
      { src: "assets/images/tau-delta-phi/frontend/login.png", label: "Member Login" },
      { src: "assets/images/tau-delta-phi/frontend/register.png", label: "Member Register" }
    ],
    backend: [
      { src: "assets/images/tau-delta-phi/backend/admin-login.png", label: "Secure Admin Access" },
      { src: "assets/images/tau-delta-phi/backend/dashboard.png", label: "Dashboard · Light Mode" },
      { src: "assets/images/tau-delta-phi/backend/dashboard-dark.png", label: "Dashboard · Dark Mode" },
      { src: "assets/images/tau-delta-phi/backend/members.png", label: "Members Listing" },
      { src: "assets/images/tau-delta-phi/backend/edit-member.png", label: "Edit Member" },
      { src: "assets/images/tau-delta-phi/backend/member-details.png", label: "Member Details · QR & Permissions" },
      { src: "assets/images/tau-delta-phi/backend/national-officers.png", label: "National Officers Listing" },
      { src: "assets/images/tau-delta-phi/backend/edit-officer.png", label: "Edit National Officer" },
      { src: "assets/images/tau-delta-phi/backend/chapters.png", label: "Chapters Listing · Albums" },
      { src: "assets/images/tau-delta-phi/backend/news.png", label: "News & Events Posts" },
      { src: "assets/images/tau-delta-phi/backend/edit-post.png", label: "Edit Post" },
      { src: "assets/images/tau-delta-phi/backend/messages.png", label: "Private Messages" },
      { src: "assets/images/tau-delta-phi/backend/groups.png", label: "Manage Groups" },
      { src: "assets/images/tau-delta-phi/backend/edit-role.png", label: "Edit Role · Permissions" },
      { src: "assets/images/tau-delta-phi/backend/activity-logs.png", label: "System Activity Logs" },
      { src: "assets/images/tau-delta-phi/backend/backup.png", label: "Database Backup" }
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
