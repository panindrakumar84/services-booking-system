export const logEvent = async (
  client,
  bookingId,
  oldStatus,
  newStatus,
  changeBy,
  notes,
) => {
  const query = `
    insert into booking_events (booking_id, old_status, new_status, change_by, notes) values($1, $2, $3, $4, $5)
    `;
  await client.query(query, [bookingId, oldStatus, newStatus, changeBy, notes]);
};
