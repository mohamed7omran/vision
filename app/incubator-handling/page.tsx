"use client";
import { useState } from "react";
import styles from "./incubatorHandling.module.css";

export default function IncubatorHandling() {
    const [date, setDate] = useState(""); // Stores the selected date
    const [secondIncubationDate, setSecondIncubationDate] = useState(""); // Stores the calculated date
    const [releaseDate, setReleaseDate] = useState(""); // Stores the calculated release date
    const [testType, setTestType] = useState("EM"); // Default test type
    const testTypes = ["EM", "Sterility", "RM", "Disinfectant", 'bulk product']; // List of test types

    const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedDate = event.target.value; // Get the selected date from the input
        setDate(selectedDate);

        // Calculate the date 2 days later
        if (selectedDate) {
            const dateObj = new Date(selectedDate);
            const twoDaysLater = dateObj.setDate(dateObj.getDate() + 2);
            const releaseDateObj = dateObj.setDate(dateObj.getDate() + 3); // Calculate release date as 5 days later
            const formattedDate = new Date(twoDaysLater).toISOString().split("T")[0]; // Format as YYYY-MM-DD
            const formattedReleaseDate = new Date(releaseDateObj).toISOString().split("T")[0]; // Format as YYYY-MM-DD
            setSecondIncubationDate(formattedDate); // Update the second incubation date
            setReleaseDate(formattedReleaseDate); // Update the release date
        } else {
            setSecondIncubationDate(""); // Clear the second incubation date if no date is selected
            setReleaseDate(""); // Clear the release date if no date is selected
        }

    };

    return (
        <div className={styles.page}>
            <h1>Incubator Handling</h1>
            <p>Manage your incubators with an Excel-like interface.</p>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Test Name</th>
                        <th>Test Type</th>
                        <th>Date</th>
                        <th>2nd Incubation Date</th>
                        <th>Release Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <input type="text" placeholder="Enter Test Name" />
                        </td>
                        <td>
                            <select value={testType} >
                                {testTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}

                            </select>
                        </td>
                        <td>
                            <input
                                type="date"
                                value={date}
                                onChange={handleDateChange}
                            />
                        </td>
                        <td>{secondIncubationDate || ""}</td>
                        <td>{releaseDate || ""}</td>
                        <td>Pending</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}