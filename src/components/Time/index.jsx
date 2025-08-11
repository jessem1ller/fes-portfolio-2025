import { useState, useEffect } from "react";
import ScrambleText from "../ScrambleText";

export default function Time() {
  // Use a valid IANA time zone identifier for Arizona.
  const myTimeZone = "America/Phoenix";
  const usersTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  // Create cleaner display text from the identifiers.
  const myTimeZoneText = myTimeZone.split("/")[1]; // "Phoenix"
  const userTimeZoneText = usersTimeZone.split("/").pop().replace("_", " "); // "New York", "London", etc.

  const [myFormattedTime, setMyFormattedTime] = useState("");
  const [userFormattedTime, setUserFormattedTime] = useState("");

  // This function correctly formats the time for a given time zone.
  const getFormattedTime = (timeZone) => {
    const options = {
      timeZone: timeZone,
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    };
    try {
      return new Intl.DateTimeFormat("en-US", options).format(new Date());
    } catch (error) {
      // Return a fallback if the time zone is invalid for any reason.
      return "Invalid Time";
    }
  };

  // This single useEffect handles both the initial render and the interval.
  useEffect(() => {
    const updateClocks = () => {
      setMyFormattedTime(getFormattedTime(myTimeZone));
      // Pass the user's time zone string directly.
      setUserFormattedTime(getFormattedTime(usersTimeZone));
    };

    // Call it once immediately so you don't have to wait 1 second for the time to show.
    updateClocks();

    // Set up the interval to update the clocks every second.
    const intervalId = setInterval(updateClocks, 1000);

    // Clean up the interval when the component unmounts.
    return () => clearInterval(intervalId);
  }, [usersTimeZone]); // Re-run if the user's time zone changes.

  return (
    <>
      <ScrambleText shuffle delay={4.2}>
        {myTimeZoneText}
      </ScrambleText>{" "}
      {myFormattedTime}
      {/* Conditionally render the user's time if it's different. */}
      {myTimeZone !== usersTimeZone && (
        <>
          <span className="header--hash">{"//"}</span>{" "}
          <ScrambleText shuffle delay={4.2}>
            {userTimeZoneText}
          </ScrambleText>{" "}
          {userFormattedTime}
        </>
      )}
    </>
  );
}
