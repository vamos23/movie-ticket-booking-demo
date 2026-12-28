// The booking rule: how many tickets may one person book?
function canBook(tickets, maxTickets) {
  return tickets <= maxTickets;
}

if (typeof module !== 'undefined') module.exports = { canBook };
