export const baseUrl = `http://localhost:3000/api`;

export async function getCustomers() {
  const res = await fetch(`${baseUrl}/customers`);
  if (!res.ok) {
    throw new Error("Failed to fetch customers");
  }
  return res.json();
}

export async function getCustomersBookings(customerId) {
  const res = await fetch(
    `${baseUrl}/customers/bookings?customerId=${customerId}`,
  );
  if (!res.ok) {
    throw new Error("Failed to fetch customer bookings");
  }
  return res.json();
}

export async function cancelCustomerBooking(bookingId) {
  const res = await fetch(`${baseUrl}/bookings/${bookingId}/cancel`, {
    method: "PATCH",
  });
  if (!res.ok) {
    throw new Error("Failed to cancel the booking");
  }
  return res.json();
}

export async function getProviders() {
  const res = await fetch(`${baseUrl}/providers`);
  if (!res.ok) {
    throw new Error("Failed to fetch the providers");
  }
  return res.json();
}

export async function getProviderJobs(providerId) {
  const res = await fetch(
    `${baseUrl}/providers/bookings?providerId=${providerId}`,
  );
  if (!res.ok) {
    throw new Error("Failed to fetch provider jobs");
  }
  return res.json();
}

export async function acceptJob(jobId) {
  const res = await fetch(`${baseUrl}/bookings/${jobId}/accept`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("Failed to accept the job");
  return res.json();
}

export async function rejectJob(jobId) {
  const res = await fetch(`${baseUrl}/bookings/${jobId}/reject`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("Failed to reject the job");
  return res.json();
}

export async function completeJob(jobId) {
  const res = await fetch(`${baseUrl}/bookings/${jobId}/complete`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("Failed to complete the job");
  return res.json();
}

export async function getAllBookings() {
  const res = await fetch(`${baseUrl}/admin/bookings`);
  if (!res.ok) {
    throw new Error("Failed to fetch bookings");
  }
  return res.json();
}

export async function getBookingDetails(bookingId) {
  const res = await fetch(`${baseUrl}/admin/bookings/${bookingId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch booking details");
  }
  return res.json();
}

export async function getBookingEvents(bookingId) {
  const res = await fetch(`${baseUrl}/admin/bookings/${bookingId}/events`);
  if (!res.ok) throw new Error("Failed to fetch the booking events");
  return res.json();
}

export async function updateBooking({
  bookingId,
  provider_id = null,
  status = null,
}) {
  const res = await fetch(`${baseUrl}/admin/bookings/${bookingId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ provider_id, status }),
  });
  if (!res.ok) throw new Error("Failed to update the booking");
  return res.json();
}
