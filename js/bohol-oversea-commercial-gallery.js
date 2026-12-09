(function () {
  var galleries = {
    backend: [
      { src: "assets/images/bohol-oversea-commercial/backend/sign-in.png", label: "Sign In · Bohollander Accounting" },
      { src: "assets/images/bohol-oversea-commercial/backend/dashboard.png", label: "Dashboard · Sales & Operations Overview" },
      { src: "assets/images/bohol-oversea-commercial/backend/sales-order.png", label: "Sales Order Entry" },
      { src: "assets/images/bohol-oversea-commercial/backend/sales-order-items.png", label: "Sales Order · Item Search" },
      { src: "assets/images/bohol-oversea-commercial/backend/purchase-order.png", label: "Purchase Order Entry" },
      { src: "assets/images/bohol-oversea-commercial/backend/purchases-dashboard.png", label: "Purchases & Payables Dashboard" },
      { src: "assets/images/bohol-oversea-commercial/backend/inventory-dashboard.png", label: "Items & Inventory Dashboard" },
      { src: "assets/images/bohol-oversea-commercial/backend/banking-dashboard.png", label: "Banking & General Ledger" },
      { src: "assets/images/bohol-oversea-commercial/backend/customers.png", label: "Customers Maintenance" },
      { src: "assets/images/bohol-oversea-commercial/backend/suppliers.png", label: "Suppliers Maintenance" },
      { src: "assets/images/bohol-oversea-commercial/backend/reports.png", label: "Reports · Aged Supplier Analyses" },
      { src: "assets/images/bohol-oversea-commercial/backend/live-delivery-monitor.jpg", label: "Live Delivery Monitor · GPS Fleet" }
    ],
    mobile: [
      { src: "assets/images/bohol-oversea-commercial/mobile/home.png", label: "Home · Device & Trip Dashboard" },
      { src: "assets/images/bohol-oversea-commercial/mobile/sale.png", label: "New Sale · Cylinder Invoice" },
      { src: "assets/images/bohol-oversea-commercial/mobile/bulk-sale.png", label: "New Sale · Bulk LPG" },
      { src: "assets/images/bohol-oversea-commercial/mobile/truck-meter.png", label: "Truck Meter · Bulk Reading" },
      { src: "assets/images/bohol-oversea-commercial/mobile/truck-meter-gauge.png", label: "Truck Meter · Tank Gauge Photo" },
      { src: "assets/images/bohol-oversea-commercial/mobile/sale-receipt.png", label: "Sale Receipt · Pending Sync" },
      { src: "assets/images/bohol-oversea-commercial/mobile/sale-receipt-bulk.png", label: "Sale Receipt · Bulk LPG" },
      { src: "assets/images/bohol-oversea-commercial/mobile/orders.png", label: "Orders · Open Deliveries" },
      { src: "assets/images/bohol-oversea-commercial/mobile/collect.png", label: "Collect Payment" },
      { src: "assets/images/bohol-oversea-commercial/mobile/collect-signature.png", label: "Collect · Customer Signature" },
      { src: "assets/images/bohol-oversea-commercial/mobile/collect-receipt.png", label: "Collect · Acknowledgement Receipt" },
      { src: "assets/images/bohol-oversea-commercial/mobile/customer-signature.png", label: "Customer Signature Pad" },
      { src: "assets/images/bohol-oversea-commercial/mobile/outbox.png", label: "Outbox · Drafts & Synced Docs" },
      { src: "assets/images/bohol-oversea-commercial/mobile/trip.png", label: "Trip · Load, Fuel & End Trip" },
      { src: "assets/images/bohol-oversea-commercial/mobile/cps.png", label: "Cylinder Pass Slip (CPS)" },
      { src: "assets/images/bohol-oversea-commercial/mobile/meter-reading.png", label: "Meter Reading · Bulk Tanks" },
      { src: "assets/images/bohol-oversea-commercial/mobile/reports.png", label: "Reports · Day Summary" }
    ]
  };

  var state = {
    backend: 0,
    mobile: 0,
    lightboxSection: "backend"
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
    initSection("backend");
    initSection("mobile");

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
