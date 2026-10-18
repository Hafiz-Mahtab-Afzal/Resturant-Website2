import { useContent } from '../content/content.js';

/** Opening-time table plus phone link, shared by menu-1, menu-2 and reservation. */
export default function OpeningTimeTable() {
  const { reservation = {}, phone = '' } = useContent();

  return (
    <>
      <table className="ul-booking-2-opening-time-table">
        <thead>
          <tr>
            <th id="reservation-col1-label">{reservation.col1_label}</th>
            <th id="reservation-col2-label">{reservation.col2_label}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td id="reservation-lunch-col1">{reservation.lunch?.col1}</td>
            <td id="reservation-lunch-col2">{reservation.lunch?.col2}</td>
          </tr>
          <tr>
            <td id="reservation-dinner-col1">{reservation.dinner?.col1}</td>
            <td id="reservation-dinner-col2">{reservation.dinner?.col2}</td>
          </tr>
        </tbody>
      </table>
      <a
        href={`tel:${phone.replace(/\s+/g, '')}`}
        className="ul-section-title ul-booking-2-opening-time-call"
        id="reservation-phone-link"
      >
        {phone}
      </a>
    </>
  );
}
