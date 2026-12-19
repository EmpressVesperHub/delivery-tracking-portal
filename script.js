
const shipments = {
  "SWD-20260790231": {
    recipient: "Cindy McAunlty",
    address: "501 W Broadway",
    city: "Newton",
    state: "Kansas",
    postalCode: "67114",
    country: "United States",
    courier: "Swift Dispatch & Courier LLC",
    service: "Standard Domestic",
    status: "Pending",
    origin: "Pending confirmation",
    estimatedDelivery: "Awaiting dispatch confirmation",
    events: [
      {
        title: "Shipment record created",
        detail: "Awaiting dispatch confirmation"
      },
      {
        title: "Package received",
        detail: "Not yet confirmed"
      },
      {
        title: "In transit",
        detail: "Awaiting carrier scan"
      },
      {
        title: "Out for delivery",
        detail: "Awaiting carrier scan"
      },
      {
        title: "Delivered",
        detail: "Awaiting delivery confirmation"
      }
    ]
  }
};

const form = document.getElementById("tracking-form");
const input = document.getElementById("tracking-number");
const result = document.getElementById("tracking-result");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const trackingNumber = input.value.trim().toUpperCase();
  const shipment = shipments[trackingNumber];

  if (!shipment) {
    result.innerHTML = `
      <p>Tracking number not found. Please check the number and try again.</p>
    `;
    return;
  }

  result.innerHTML = `
    <div style="background:white;color:#17243b;padding:24px;border-radius:10px;">
      <h2>Shipment details</h2>
      <p><strong>Tracking number:</strong> ${trackingNumber}</p>
      <p><strong>Recipient:</strong> ${shipment.recipient}</p>
      <p><strong>Destination:</strong> ${shipment.address},
      ${shipment.city}, ${shipment.state} ${shipment.postalCode},
      ${shipment.country}</p>
      <p><strong>Courier:</strong> ${shipment.courier}</p>
      <p><strong>Service:</strong> ${shipment.service}</p>
      <p><strong>Status:</strong> ${shipment.status}</p>
      <p><strong>Origin:</strong> ${shipment.origin}</p>
      <p><strong>Estimated delivery:</strong>
      ${shipment.estimatedDelivery}</p>
      <hr style="margin:18px 0;">
      <h3>Tracking history</h3>
      <ul>
        ${shipment.events.map(item => `
          <li style="margin:12px 0;">
            <strong>${item.title}</strong><br>
            ${item.detail}
          </li>
        `).join("")}
      </ul>
      <p style="margin-top:16px;font-size:12px;color:#777;">
        Test record only. Physical shipment and carrier scans are not confirmed.
      </p>
    </div>
  `;
});
