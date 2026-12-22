
/*
 * SWIFT DISPATCH & COURIER LLC
 * Static Shipment Tracking System
 *
 * Automatic simulated tracking: DISABLED
 * Mock WebSocket: REMOVED
 * Automatic delivery progression: DISABLED
 *
 * Test record only. Shipment movement requires
 * independent carrier confirmation.
 */

// ==========================================
// 1. SHIPMENT DATABASE
// ==========================================

const shipments = {
  "SWD-20260790231": {
    trackingNumber: "SWD-20260790231",

    recipient: "Sample Customer",
    address: "Test Address",
    city: "Newton",
    state: "Kansas",
    postalCode: "00000",
    country: "United States",

    courier: "Swift Dispatch & Courier LLC",
    service: "Standard Domestic",

    status: "Pending — In Transit",

    origin: "Pending confirmation",
    destination: "Newton, Kansas",

    estimatedDelivery: "Awaiting dispatch confirmation",

    carrierReference: "Not assigned",

    events: [
      {
        title: "Shipment record created",
        detail: "Test record awaiting dispatch",
        status: "completed"
      },
      {
        title: "Package received",
        detail: "Awaiting carrier confirmation",
        status: "pending"
      },
      {
        title: "In transit",
        detail: "Awaiting verified carrier scan",
        status: "pending"
      },
      {
        title: "Out for delivery",
        detail: "Pending carrier confirmation",
        status: "pending"
      },
      {
        title: "Delivered",
        detail: "Pending delivery confirmation",
        status: "pending"
      }
    ]
  }
};


// ==========================================
// 2. TRACKING SYSTEM STATE
// ==========================================

let currentShipment = null;

const STATIC_STATUS = "Pending — In Transit";


// ==========================================
// 3. FIND HTML ELEMENTS
// ==========================================

function getElement(id) {
  return document.getElementById(id);
}


// ==========================================
// 4. DISPLAY SHIPMENT INFORMATION
// ==========================================

function renderGrid(elementId, data) {
  const container = getElement(elementId);

  if (!container) return;

  container.replaceChildren();

  Object.entries(data).forEach(([label, value]) => {
    const labelElement = document.createElement("div");
    labelElement.className = "label";
    labelElement.textContent = label;

    const valueElement = document.createElement("div");
    valueElement.className = "value";
    valueElement.textContent = value ?? "Not available";

    container.appendChild(labelElement);
    container.appendChild(valueElement);
  });
}


// ==========================================
// 5. DISPLAY TRACKING HISTORY
// ==========================================

function renderTimeline(events) {
  const timeline = getElement("timeline");

  if (!timeline) return;

  timeline.replaceChildren();

  events.forEach((event, index) => {
    const item = document.createElement("div");

    item.className =
      "timeline-item " +
      (event.status === "completed" ? "completed" : "");

    const number = document.createElement("div");
    number.className = "timeline-number";
    number.textContent = String(index + 1);

    const content = document.createElement("div");
    content.className = "timeline-content";

    const heading = document.createElement("h4");
    heading.textContent = event.title;

    const description = document.createElement("p");
    description.textContent = event.detail;

    content.appendChild(heading);
    content.appendChild(description);

    item.appendChild(number);
    item.appendChild(content);

    timeline.appendChild(item);
  });
}


// ==========================================
// 6. RENDER COMPLETE SHIPMENT RECORD
// ==========================================

function renderShipment(shipment) {
  const trackingDisplay = getElement("displayTracking");
  const statusBadge = getElement("statusBadge");

  if (trackingDisplay) {
    trackingDisplay.textContent = shipment.trackingNumber;
  }

  if (statusBadge) {
    statusBadge.textContent = STATIC_STATUS;
    statusBadge.className = "badge";
  }

  renderGrid("recipientGrid", {
    "Recipient": shipment.recipient,
    "Delivery address": shipment.address,
    "City": shipment.city,
    "State": shipment.state,
    "ZIP code": shipment.postalCode,
    "Country": shipment.country
  });

  renderGrid("deliveryGrid", {
    "Courier": shipment.courier,
    "Shipment type": shipment.service,
    "Origin": shipment.origin,
    "Destination": shipment.destination,
    "Tracking status": STATIC_STATUS,
    "Estimated delivery": shipment.estimatedDelivery,
    "Carrier reference": shipment.carrierReference
  });

  renderTimeline(shipment.events);

  const liveText = getElement("liveText");

  if (liveText) {
    liveText.textContent = "Automatic tracking updates disabled";
  }
}


// ==========================================
// 7. TRACK SHIPMENT
// ==========================================

async function trackShipment() {
  const input = getElement("trackingInput");
  const button = getElement("trackBtn");
  const error = getElement("errorMsg");
  const loading = getElement("loading");
  const result = getElement("result");

  if (!input || !result) return;

  const trackingNumber = input.value.trim().toUpperCase();

  if (error) {
    error.textContent = "";
    error.classList.add("hidden");
  }

  result.classList.add("hidden");

  if (!trackingNumber) {
    if (error) {
      error.textContent = "Please enter a tracking number.";
      error.classList.remove("hidden");
    }
    return;
  }

  if (button) button.disabled = true;

  if (loading) {
    loading.textContent = "Retrieving shipment record...";
    loading.classList.remove("hidden");
  }

  try {
    const shipment = shipments[trackingNumber];

    if (!shipment) {
      throw new Error(
        "Tracking number not found. Please check and try again."
      );
    }

    // Create an independent copy of the static record.
    currentShipment = JSON.parse(JSON.stringify(shipment));

    // Enforce the fixed display status.
    currentShipment.status = STATIC_STATUS;

    renderShipment(currentShipment);

    result.classList.remove("hidden");

  } catch (err) {
    if (error) {
      error.textContent = err.message;
      error.classList.remove("hidden");
    }

  } finally {
    if (loading) loading.classList.add("hidden");
    if (button) button.disabled = false;
  }
}


// ==========================================
// 8. COPY TRACKING NUMBER
// ==========================================

async function copyTracking() {
  const tracking = getElement("displayTracking");

  if (!tracking) return;

  try {
    await navigator.clipboard.writeText(
      tracking.textContent
    );

    const button = document.querySelector(".copy-btn");

    if (button) {
      const originalText = button.innerHTML;

      button.textContent = "Copied!";

      setTimeout(() => {
        button.innerHTML = originalText;
      }, 2000);
    }

  } catch (err) {
    alert("Unable to copy tracking number.");
  }
}


// ==========================================
// 9. INITIALIZE TRACKING PAGE
// ==========================================

function initializeTracking() {
  const input = getElement("trackingInput");
  const button = getElement("trackBtn");

  if (button) {
    button.addEventListener("click", trackShipment);
  }

  if (input) {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        trackShipment();
      }
    });

    if (input.value.trim()) {
      trackShipment();
    }
  }

  const liveText = getElement("liveText");

  if (liveText) {
    liveText.textContent = "Automatic tracking updates disabled";
  }
}


// ==========================================
// 10. START APPLICATION
// ==========================================

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeTracking
  );
} else {
  initializeTracking();
}
