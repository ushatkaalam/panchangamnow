//
// Panchangam Query Application
//


//
// CSV files
// These files are one level above the query folder.
// All date/time data in the CSV files is UTC.
//

const DATA_FILES =
{
    thithi:
        "../data_thithi.csv",

    nakshatram:
        "../data_nakshatram.csv",

    yogam:
        "../data_yogam.csv",

    karanam:
        "../data_karanam.csv"
};

//
// Dropdown CSV files
// These files are one level above the query folder.
//
const DROPDOWN_FILES =
{
    thithi:
        "../thithi_dropdown.csv",

    paksham:
        "../paksham_dropdown.csv",

    nakshatram:
        "../nakshatram_dropdown.csv",

    yogam:
        "../yogam_dropdown.csv",

    karanam:
        "../karanam_dropdown.csv",

    sowramanam:
        "../sowramanam_masam_dropdown.csv",

    chaandramaanam:
        "../chandramanam_masam_dropdown.csv",

    commonYear:
        "../common_year_desc.csv"
};

//
// CCYY data files
// These files are one level above the query folder.
//

const CCYY_FILES =
{
    sowramanam:
        "../sowramanam_ccyy_data.csv",

    chaandramaanam:
        "../chandramanam_ccyy_data.csv"
};

const CCYY_DATA =
{
    sowramanam: [],
    chaandramaanam: []
};

function updateCurrentDateTime()
{
    const now =
        new Date();

    const formatted =
        new Intl.DateTimeFormat(
            undefined,
            {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
                second: "2-digit"
            }
        ).format(now);

    document
        .getElementById("currentDateTime")
        .textContent =
            "Current date & time: " + formatted;
}

updateCurrentDateTime();
//
// Software attribution and contact information
//
function createAppCredits()
{
    const currentDateTime =
        document.getElementById("currentDateTime");

    if (!currentDateTime)
    {
        return;
    }

    let appCredits =
        document.getElementById("appCredits");

    if (!appCredits)
    {
        appCredits =
            document.createElement("div");

        appCredits.id = "appCredits";

        appCredits.style.display = "block";
        appCredits.style.width = "100%";
        appCredits.style.textAlign = "center";
        
        appCredits.style.fontSize = "2.0em";
        appCredits.style.fontStyle = "italic";
        appCredits.style.lineHeight = "1.5";
        appCredits.style.marginTop = "5px";
        appCredits.style.marginBottom = "8px";
        appCredits.style.lineHeight = "1.5";
        appCredits.style.marginTop = "5px";
        appCredits.style.marginBottom = "8px";

        appCredits.innerHTML = `
            <div>Software designed, developed and maintained by</div>
            <div>Ashok Krishnamoorthy, Portland, OR, USA</div>
        `;

        currentDateTime.insertAdjacentElement(
            "beforebegin",
            appCredits
        );
    }
}
setInterval(
    updateCurrentDateTime,
    1000
);

//
// Load and build the month dropdown
// from the appropriate CSV file
//
function populateMonthDropdown(
    selectId,
    monthTypeId
)
{
    const monthType =
        document.getElementById(
            monthTypeId
        ).value;

    const monthSelect =
        document.getElementById(
            selectId
        );

    if (!monthSelect)
    {
        return;
    }

    //
    // Show temporary loading option
    //
    monthSelect.innerHTML =
        '<option value="">Loading Months...</option>';

    //
    // Select the correct CSV file
    //
    const csvFile =
        DROPDOWN_FILES[monthType];

    if (!csvFile)
    {
        monthSelect.innerHTML =
            '<option value="">Unable to load Months</option>';

        console.error(
            "No month dropdown file for:",
            monthType
        );

        return;
    }

    //
    // Read the CSV
    //
    fetch(csvFile)
        .then(
            function(response)
            {
                if (!response.ok)
                {
                    throw new Error(
                        "Unable to read month dropdown CSV: " +
                        response.url
                    );
                }

                return response.text();
            }
        )
        .then(
            function(csvText)
            {
                const rows =
                    parseCSV(csvText);

                //
                // Start with default option
                //
                monthSelect.innerHTML =
                    '<option value="">Select Month</option>';

                //
                // Build month options
                //
                rows.forEach(
                    function(row)
                    {
                        //
                        // Make sure row has an ID
                        //
                        if (!row.id)
                        {
                            return;
                        }

                        //
                        // Display all language names
                        //
                        const displayText =
                            [
                                row.english,
                                row.sanskrit,
                                row.tamil,
                                row.telugu,
                                row.kannada
                            ]
                            .filter(
                                function(value)
                                {
                                    return value &&
                                           value.trim() !== "";
                                }
                            )
                            .join(" / ");

                        //
                        // Create option
                        //
                        const option =
                            document.createElement("option");

                        //
                        // Use CSV ID as actual value
                        //
                        option.value =
                            row.id;

                        //
                        // Display multilingual name
                        //
                        option.textContent =
                            displayText;

                        monthSelect.appendChild(
                            option
                        );
                    }
                );
            }
        )
        .catch(
            function(error)
            {
                console.error(error);

                monthSelect.innerHTML =
                    '<option value="">Unable to load Months</option>';
            }
        );
}



//
// Wait until page has loaded
//
document.addEventListener(
    "DOMContentLoaded",
    function()
    {        createAppCredits();
        //
        // Connect buttons
        //
        document
            .getElementById("btnThithi")
            .addEventListener(
                "click",
                function()
                {
                    showQuery("thithi");
                });

        document
            .getElementById("btnDate")
            .addEventListener(
                "click",
                function()
                {
                    showQuery("date");
                });

        document
            .getElementById("btnNakshatram")
            .addEventListener(
                "click",
                function()
                {
                    showQuery("nakshatram");
                });


        //
        // Start with Thithi query
        //
        showQuery("thithi");
    });



//
// Display the selected query form
//
function showQuery(type)
{
    //
    // Remove active from all buttons
    //
    document
        .querySelectorAll(".queryCategory")
        .forEach(
            function(button)
            {
                button.classList.remove("active");
            });


    //
    // Get form container
    //
    const form =
        document.getElementById("queryForm");


    //
    // Select the correct button
    //
    if (type === "thithi")
    {
        document
            .getElementById("btnThithi")
            .classList.add("active");
    }

    if (type === "date")
    {
        document
            .getElementById("btnDate")
            .classList.add("active");
    }

    if (type === "nakshatram")
    {
        document
            .getElementById("btnNakshatram")
            .classList.add("active");
    }


    //
    // Create Thithi form
    //
    if (type === "thithi")
    {
        form.innerHTML =
        `
            <h2>Query by Thithi</h2>

<div class="formRow">
    <label for="thithiMonthType">
        Chaandramaanam/Sowramanam
    </label>

    <select id="thithiMonthType">
        <option value="sowramanam">
            Sowramanam
        </option>

        <option value="chaandramaanam">
            Chaandramaanam
        </option>
    </select>
</div>


<div class="formRow">
    <label for="thithiYear">
        Year
    </label>

    <select id="thithiYear">
        <option value="">
            Select Year
        </option>
    </select>
</div>


<div class="formRow">
    <label for="thithiMonth">
        Month
    </label>

    <select id="thithiMonth">
        <option value="">
            Select Month
        </option>
    </select>
</div>


<div class="formRow">
    <label for="paksham">
        Paksham
    </label>

    <select id="paksham">
        <option value="">
            Select Paksham
        </option>
    </select>
</div>


<div class="formRow">
    <label for="thithi">
        Thithi
    </label>

    <select id="thithi">
        <option value="">
            Select Thithi
        </option>
    </select>
</div>





<button
    id="runButton"
    onclick="runQuery('thithi')">
    Run Query
</button>
        `;


//
// Set up Thithi month selection
//
document
    .getElementById("thithiMonthType")
    .addEventListener(
        "change",
        function()
        {
            loadCCYYYears(
                "thithiMonthType",
                "thithiYear",
                "thithiMonth"
            );
        }
    );

//
// Reset Run Query button when a parameter changes
//
[
    "thithiMonthType",
    "thithiYear",
    "thithiMonth",
    "paksham",
    "thithi"
].forEach(
    function(selectId)
    {
        document
            .getElementById(selectId)
            .addEventListener(
                "change",
                function()
                {
                    setQueryButton(true);
                }
            );
    }
);


document
    .getElementById("thithiYear")
    .addEventListener(
        "change",
        function()
        {
            populateCCYYMonthDropdown(
                "thithiMonthType",
                "thithiYear",
                "thithiMonth"
            );
        }
    );


loadPakshamDropdown();

loadThithiDropdown();


loadCCYYYears(
    "thithiMonthType",
    "thithiYear",
    "thithiMonth"
);

    }
    //
    // Create Calendar Date form
    //
    if (type === "date")
    {
        form.innerHTML =
        `
            <h2>Query by Date</h2>

            <div class="formRow">

                <label for="calendarDate">
                    Date
                </label>

                <input
                type="date"
                id="calendarDate">

                <div id="selectedCalendarDate"></div>

                <div class="dateHint">
                    Tip: Click the calendar icon on the right
                    to select a date.
                </div>

            </div>

            <button
                id="runButton"
                onclick="runQuery('date')">
                Run Query
            </button>
        `;
                //
        // Reset Run Query button when date changes
        //
        document
            .getElementById("calendarDate")
            .addEventListener(
        "change",
        function()
        {
            const selectedDate = this.value;

            if (selectedDate)
            {
                const date =
                    new Date(
                        selectedDate + "T00:00:00"
                    );

                document
                    .getElementById("selectedCalendarDate")
                    .textContent =
                        date.toLocaleDateString(
                            undefined,
                            {
                                year: "numeric",
                                month: "long",
                                day: "numeric"
                            }
                        );
            }
            else
            {
                document
                    .getElementById("selectedCalendarDate")
                    .textContent = "";
            }

            setQueryButton(true);
        }
    );
    }


    //
    // Create Nakshatram form
    //
    if (type === "nakshatram")
    {
        form.innerHTML =
        `
            <h2>Query by Nakshatram</h2>

            <div class="formRow">

                <label for="nakshatramMonthType">
                    Chaandramaanam/Sowramanam
                </label>

                <select id="nakshatramMonthType">

                    <option value="sowramanam">
                        Sowramanam
                    </option>

                    <option value="chaandramaanam">
                        Chaandramaanam
                    </option>

                </select>

            </div>

            <div class="formRow">

                <label for="nakshatramYear">
                    Year
                </label>

                <select id="nakshatramYear">

                    <option value="">
                        Select Year
                    </option>
                    
                </select>

            </div>
            <div class="formRow">

                <label for="nakshatramMonth">
                    Month
                </label>

                <select id="nakshatramMonth">

                    <option value="">
                        Select Month
                    </option>

                </select>

            </div>


            


            <div class="formRow">

                <label for="nakshatram">
                    Nakshatram
                </label>

                <select id="nakshatram">

                    <option value="">
                        Select Nakshatram
                    </option>
                
                </select>

            </div>


            <button
                id="runButton"
                onclick="runQuery('nakshatram')">
                Run Query
            </button>
        `;
                //
        // Reset Run Query button when a parameter changes
        //
        [
            "nakshatramMonthType",
            "nakshatramYear",
            "nakshatramMonth",
            "nakshatram"
        ].forEach(
            function(selectId)
            {
                document
                    .getElementById(selectId)
                    .addEventListener(
                        "change",
                        function()
                        {
                            setQueryButton(true);
                        }
                    );
            }
        );


        
        //
        // Month system changed
        //
document
    .getElementById("nakshatramMonthType")
    .addEventListener(
        "change",
        function()
        {
            loadCCYYYears(
                "nakshatramMonthType",
                "nakshatramYear",
                "nakshatramMonth"
            );
        }
    );

//
// Year changed
//
document
    .getElementById("nakshatramYear")
    .addEventListener(
        "change",
        function()
        {
            populateCCYYMonthDropdown(
                "nakshatramMonthType",
                "nakshatramYear",
                "nakshatramMonth"
            );
        }
    );
        
        //
        // Load Nakshatram dropdown
        //
        loadNakshatramDropdown();
        loadCCYYYears(
            "nakshatramMonthType",
            "nakshatramYear",
            "nakshatramMonth"
        );
        
    }


    //
    // Clear old results when changing query
    //
    document
        .getElementById("resultsContent")
        .innerHTML = "";
}



//
// Convert CSV text into an array of objects
//
function parseCSV(text)
{
    const lines =
        text
            .trim()
            .split(/\r?\n/);

    if (lines.length < 2)
    {
        return [];
    }


    const headers =
        lines[0]
            .split(",")
            .map(
                function(header)
                {
                    return header.trim();
                }
            );


    const rows = [];


    for (let i = 1; i < lines.length; i++)
    {
        if (lines[i].trim() === "")
        {
            continue;
        }


        const values =
            lines[i]
                .split(",");


        const row = {};


        headers.forEach(
            function(header, index)
            {
                row[header] =
                    values[index] !== undefined
                        ? values[index].trim()
                        : "";
            }
        );


        rows.push(row);
    }


    return rows;
}
//
// Build a multilingual description from a dropdown CSV row.
//
function getMultilingualDescription(row)
{
    return [
        row.english,
        row.sanskrit,
        row.tamil,
        row.telugu,
        row.kannada
    ]
    .filter(
        function(value)
        {
            return value &&
                   value.trim() !== "";
        }
    )
    .join(" / ");
}


//
// Build a lookup map from a dropdown CSV.
//
function buildDescriptionMap(csvText)
{
    const rows =
        parseCSV(csvText);

    const descriptions =
        new Map();

    rows.forEach(
        function(row)
        {
            const id =
                (row.id || "").trim();

            if (!id)
            {
                return;
            }

            descriptions.set(
                id,
                getMultilingualDescription(row)
            );
        }
    );

    return descriptions;
}
//
// Load CCYY year data
//
function loadCCYYYears(
    monthTypeId,
    yearSelectId,
    monthSelectId
)
{
    const monthType =
        document.getElementById(monthTypeId).value;

    const yearSelect =
        document.getElementById(yearSelectId);

    const monthSelect =
        document.getElementById(monthSelectId);

    yearSelect.innerHTML =
        '<option value="">Loading Years...</option>';

    monthSelect.innerHTML =
        '<option value="">Select Month</option>';

    Promise.all(
        [
            fetch(CCYY_FILES[monthType]),
            fetch(DROPDOWN_FILES.commonYear)
        ]
    )
    .then(
        function(responses)
        {
            responses.forEach(
                function(response)
                {
                    if (!response.ok)
                    {
                        throw new Error(
                            "Unable to load dropdown data: " +
                            response.url
                        );
                    }
                }
            );

            return Promise.all(
                responses.map(
                    function(response)
                    {
                        return response.text();
                    }
                )
            );
        }
    )
    .then(
        function(texts)
        {
            const ccyyRows =
                parseCSV(texts[0]);

            const yearDescRows =
                parseCSV(texts[1]);

            //
            // Save CCYY data for Month dropdown
            //
            CCYY_DATA[monthType] =
                ccyyRows;

            //
            // Build Varsham description lookup
            //
            const yearDescriptions =
                new Map();

            yearDescRows.forEach(
                function(row)
                {
                    const id =
                        (row.id || "").trim();

                    if (!id)
                    {
                        return;
                    }

                    const displayText =
                        [
                            row.english,
                            row.sanskrit,
                            row.tamil,
                            row.telugu,
                            row.kannada
                        ]
                        .filter(
                            function(value)
                            {
                                return value &&
                                       value.trim() !== "";
                            }
                        )
                        .join(" / ");

                    yearDescriptions.set(
                        id,
                        displayText
                    );
                }
            );

            //
            // Build unique Year list
            //
            const years =
                new Map();

            ccyyRows.forEach(
                function(row)
                {
                    const startCCYY =
                        (row.start_ccyy || "").trim();

                    const endCCYY =
                        (row.end_ccyy || "").trim();

                    const varsham =
                        (row.Varsham || "").trim();

                    if (
                        !startCCYY ||
                        !endCCYY ||
                        !varsham
                    )
                    {
                        return;
                    }
                    //
                    // Include only years starting from 2026
                    //
                    if (Number(startCCYY) < 2026)
                    {
                        return;
                    }
                    if (!years.has(varsham))
                    {
                        years.set(
                            varsham,
                            {
                                startCCYY:
                                    startCCYY,

                                endCCYY:
                                    endCCYY
                            }
                        );
                    }
                }
            );

            yearSelect.innerHTML =
                '<option value="">Select Year</option>';

            years.forEach(
                function(yearInfo, varsham)
                {
                    const option =
                        document.createElement("option");

                    //
                    // Keep Varsham code as actual value
                    //
                    option.value =
                        varsham;

                    //
                    // Get multilingual Varsham description
                    //
                    const yearDescription =
                        yearDescriptions.get(varsham) ||
                        varsham;

                    //
                    // Display:
                    // 2022-2023 - multilingual description
                    //
                    option.textContent =
                        yearInfo.startCCYY +
                        "-" +
                        yearInfo.endCCYY +
                        " - " +
                        yearDescription;

                    yearSelect.appendChild(
                        option
                    );
                }
            );

            monthSelect.innerHTML =
                '<option value="">Select Month</option>';
        }
    )
    .catch(
        function(error)
        {
            console.error(
                "Error loading CCYY data:",
                error
            );

            yearSelect.innerHTML =
                '<option value="">Unable to load years</option>';

            monthSelect.innerHTML =
                '<option value="">Select Month</option>';
        }
    );
}

function populateCCYYMonthDropdown(
    monthTypeId,
    yearSelectId,
    monthSelectId
)
{
    const monthType =
        document.getElementById(monthTypeId).value;

    const varsham =
        document.getElementById(yearSelectId).value;

    const monthSelect =
        document.getElementById(monthSelectId);

    monthSelect.innerHTML =
        '<option value="">Select Month</option>';

    if (!varsham)
    {
        return;
    }

    //
    // Get CCYY rows already loaded
    //
    const rows =
        CCYY_DATA[monthType] || [];

    //
    // Get the appropriate Masam description file
    //
    const monthDescriptionFile =
        DROPDOWN_FILES[monthType];

    if (!monthDescriptionFile)
    {
        console.error(
            "No month description file for:",
            monthType
        );

        return;
    }

    //
    // Read Masam descriptions
    //
    fetch(monthDescriptionFile)
        .then(
            function(response)
            {
                if (!response.ok)
                {
                    throw new Error(
                        "Unable to load month description CSV: " +
                        response.url
                    );
                }

                return response.text();
            }
        )
        .then(
            function(text)
            {
                const monthDescRows =
                    parseCSV(text);

                //
                // Build Masam description lookup
                //
                const monthDescriptions =
                    new Map();

                monthDescRows.forEach(
                    function(row)
                    {
                        const id =
                            (row.id || "").trim();

                        if (!id)
                        {
                            return;
                        }

                        const displayText =
                            [
                                row.english,
                                row.sanskrit,
                                row.tamil,
                                row.telugu,
                                row.kannada
                            ]
                            .filter(
                                function(value)
                                {
                                    return value &&
                                           value.trim() !== "";
                                }
                            )
                            .join(" / ");

                        monthDescriptions.set(
                            id,
                            displayText
                        );
                    }
                );

                //
                // Build unique Masam list
                // for the selected Varsham
                //
                const months =
                    new Set();

                rows.forEach(
                    function(row)
                    {
                        const rowVarsham =
                            (row.Varsham || "").trim();

                        const masam =
                            (row.Masam || "").trim();

                        if (
                            rowVarsham === varsham &&
                            masam
                        )
                        {
                            months.add(masam);
                        }
                    }
                );

                //
                // Build Month dropdown
                //
                months.forEach(
                    function(masam)
                    {
                        const option =
                            document.createElement("option");

                        //
                        // Keep Masam code as actual value
                        //
                        option.value =
                            masam;

                        //
                        // Display multilingual Masam description
                        //
                        option.textContent =
                            monthDescriptions.get(masam) ||
                            masam;

                        monthSelect.appendChild(
                            option
                        );
                    }
                );
            }
        )
        .catch(
            function(error)
            {
                console.error(
                    "Error loading month descriptions:",
                    error
                );

                monthSelect.innerHTML =
                    '<option value="">Unable to load Months</option>';
            }
        );
}
//
// Load Paksham dropdown from CSV
//
function loadPakshamDropdown()
{
    const pakshamSelect =
        document.getElementById("paksham");

    if (!pakshamSelect)
    {
        return;
    }

    fetch(DROPDOWN_FILES.paksham)
        .then(
            function(response)
            {
                if (!response.ok)
                {
                    throw new Error(
                        "Unable to read Paksham dropdown CSV: " +
                        response.url
                    );
                }

                return response.text();
            }
        )
        .then(
            function(csvText)
            {
                const rows =
                    parseCSV(csvText);

                //
                // Keep the first option
                //
                pakshamSelect.innerHTML =
                    '<option value="">Select Paksham</option>';

                rows.forEach(
                    function(row)
                    {
                        //
                        // Make sure the row has an ID
                        //
                        if (!row.id)
                        {
                            return;
                        }

                        //
                        // Concatenate all languages
                        //
                        const displayText =
                            [
                                row.english,
                                row.sanskrit,
                                row.tamil,
                                row.telugu,
                                row.kannada
                            ]
                            .filter(
                                function(value)
                                {
                                    return value &&
                                           value.trim() !== "";
                                }
                            )
                            .join(" / ");

                        const option =
                            document.createElement("option");

                        //
                        // Actual value used by query
                        //
                        option.value =
                            row.id;

                        //
                        // Text displayed to user
                        //
                        option.textContent =
                            displayText;

                        pakshamSelect.appendChild(option);
                    }
                );
            }
        )
        .catch(
            function(error)
            {
                console.error(error);

                pakshamSelect.innerHTML =
                    '<option value="">Unable to load Paksham</option>';
            }
        );
}

//
// Load Thithi dropdown from CSV
//
function loadThithiDropdown()
{
    const thithiSelect =
        document.getElementById("thithi");

    if (!thithiSelect)
    {
        return;
    }

    fetch(DROPDOWN_FILES.thithi)
        .then(
            function(response)
            {
                if (!response.ok)
                {
                    throw new Error(
                        "Unable to read Thithi dropdown CSV: " +
                        response.url
                    );
                }

                return response.text();
            }
        )
        .then(
            function(csvText)
            {
                const rows =
                    parseCSV(csvText);

                //
                // Keep the first option
                //
                thithiSelect.innerHTML =
                    '<option value="">Select Thithi</option>';

                rows.forEach(
                    function(row)
                    {
                        //
                        // Make sure the row has an ID
                        //
                        if (!row.id)
                        {
                            return;
                        }

                        //
                        // Concatenate all languages
                        //
                        const displayText =
                            [
                                row.english,
                                row.sanskrit,
                                row.tamil,
                                row.telugu,
                                row.kannada
                            ]
                            .filter(
                                function(value)
                                {
                                    return value &&
                                           value.trim() !== "";
                                }
                            )
                            .join(" / ");

                        const option =
                            document.createElement("option");

                        //
                        // Actual value used by query
                        //
                        option.value =
                            row.id;

                        //
                        // Text displayed to user
                        //
                        option.textContent =
                            displayText;

                        thithiSelect.appendChild(option);
                    }
                );
            }
        )
        .catch(
            function(error)
            {
                console.error(error);

                thithiSelect.innerHTML =
                    '<option value="">Unable to load Thithi</option>';
            }
        );
}
//
// Load Nakshatram dropdown from CSV
//
function loadNakshatramDropdown()
{
    const nakshatramSelect =
        document.getElementById("nakshatram");

    if (!nakshatramSelect)
    {
        return;
    }

    fetch(DROPDOWN_FILES.nakshatram)
        .then(
            function(response)
            {
                if (!response.ok)
                {
                    throw new Error(
                        "Unable to read Nakshatram dropdown CSV: " +
                        response.url
                    );
                }

                return response.text();
            }
        )
        .then(
            function(csvText)
            {
                const rows =
                    parseCSV(csvText);

                //
                // Keep the first option
                //
                nakshatramSelect.innerHTML =
                    '<option value="">Select Nakshatram</option>';

                rows.forEach(
                    function(row)
                    {
                        //
                        // Make sure the row has an ID
                        //
                        if (!row.id)
                        {
                            return;
                        }

                        //
                        // Concatenate all languages
                        //
                        const displayText =
                            [
                                row.english,
                                row.sanskrit,
                                row.tamil,
                                row.telugu,
                                row.kannada
                            ]
                            .filter(
                                function(value)
                                {
                                    return value &&
                                           value.trim() !== "";
                                }
                            )
                            .join(" / ");

                        const option =
                            document.createElement("option");

                        //
                        // Actual value used by query
                        //
                        option.value =
                            row.id;

                        //
                        // Text displayed to user
                        //
                        option.textContent =
                            displayText;

                        nakshatramSelect.appendChild(option);
                    }
                );
            }
        )
        .catch(
            function(error)
            {
                console.error(error);

                nakshatramSelect.innerHTML =
                    '<option value="">Unable to load Nakshatram</option>';
            }
        );
}
//
// Create a UTC Date from a CSV date and time
//
// Example:
// date = 20260715
// hour = 6
// mins = 21
//
// The returned Date represents:
//
// 2026-07-15 06:21 UTC
//
function csvUTCDate(
    dateValue,
    hourValue,
    minsValue
)
{
    //
    // Clean the CSV values
    //
    let dateString =
        String(dateValue)
            .trim()
            .replace(/^"|"$/g, "");

    let hourString =
        String(hourValue)
            .trim()
            .replace(/^"|"$/g, "");

    let minsString =
        String(minsValue)
            .trim()
            .replace(/^"|"$/g, "");


    //
    // Handle values such as 20260715.0
    //
    dateString =
        dateString.replace(
            /\.0$/,
            ""
        );


    //
    // Date must be exactly YYYYMMDD
    //
    if (!/^\d{8}$/.test(dateString))
    {
        console.error(
            "Invalid CSV date:",
            dateValue
        );

        return null;
    }


    const year =
        Number(
            dateString.substring(0, 4)
        );

    const month =
        Number(
            dateString.substring(4, 6)
        ) - 1;

    const day =
        Number(
            dateString.substring(6, 8)
        );

    const hour =
        Number(hourString);

    const mins =
        Number(minsString);


    //
    // Validate time
    //
    if (
        !Number.isFinite(hour) ||
        !Number.isFinite(mins)
    )
    {
        console.error(
            "Invalid CSV time:",
            dateValue,
            hourValue,
            minsValue
        );

        return null;
    }


    //
    // Create UTC date
    //
    const result =
        new Date(
            Date.UTC(
                year,
                month,
                day,
                hour,
                mins,
                0,
                0
            )
        );


    //
    // Final validation
    //
    if (isNaN(result.getTime()))
    {
        console.error(
            "Invalid UTC date:",
            dateValue,
            hourValue,
            minsValue
        );

        return null;
    }


    return result;
}
//
// Format a UTC Date in the user's timezone
//
function formatLocalDateTime(date)
{
    const timeZone =
        Intl.DateTimeFormat()
            .resolvedOptions()
            .timeZone;

    return new Intl.DateTimeFormat(
        "en-US",
        {
            timeZone: timeZone,
            year: "numeric",
            month: "long",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        }
    ).format(date);
}



//
// Get the user's timezone
//
function getUserTimeZone()
{
    return Intl.DateTimeFormat()
        .resolvedOptions()
        .timeZone;
}



//
// Determine whether a UTC interval overlaps
// the selected LOCAL calendar date.
//
// The CSV data is UTC.
// The selected date is the user's local date.
//
function overlapsLocalDate(
    startDate,
    endDate,
    selectedDate
)
{
    const formatter =
        new Intl.DateTimeFormat(
            "en-CA",
            {
                timeZone:
                    getUserTimeZone(),
                year: "numeric",
                month: "2-digit",
                day: "2-digit"
            }
        );


    const startLocalDate =
        formatter.format(startDate);

    const endLocalDate =
        formatter.format(endDate);


    //
    // The record overlaps the selected
    // local calendar date when its local
    // date range includes that date.
    //
    return (
        startLocalDate <= selectedDate &&
        endLocalDate >= selectedDate
    );
}



//
// Create a table
//
function createResultTable(
    title,
    headers,
    rows
)
{
    let html =
        "<h3>" +
        title +
        "</h3>";


    if (rows.length === 0)
    {
        html +=
            "<p>No data found for the selected date.</p>";

        return html;
    }


    html +=
        "<table class='queryResultTable'>";


    html += "<thead><tr>";


    headers.forEach(
        function(header)
        {
            html +=
                "<th>" +
                header +
                "</th>";
        }
    );


    html +=
        "</tr></thead>";


    html +=
        "<tbody>";


    rows.forEach(
        function(row)
        {
            html += "<tr>";


            row.forEach(
                function(value)
                {
                    html +=
                        "<td>" +
                        value +
                        "</td>";
                }
            );


            html += "</tr>";
        }
    );


    html +=
        "</tbody></table>";


    return html;
}


//
// Get the text currently displayed
// for a selected dropdown option.
//
function getSelectedOptionText(selectId)
{
    const select =
        document.getElementById(selectId);

    if (!select)
    {
        return "";
    }

    const option =
        select.options[
            select.selectedIndex
        ];

    if (!option)
    {
        return "";
    }

    return option.textContent.trim();
}

//
// Set the Thithi query button state.
//
function setQueryButton(needsQuery)
{
    const button =
        document.getElementById("runButton");

    if (!button)
    {
        return;
    }

    if (needsQuery)
    {
        button.textContent = "Run Query";
        button.disabled = false;
    }
    else
    {
        button.textContent = "See Results Below";
        button.disabled = true;
    }
}

//
// Run selected query
//
function runQuery(type)
{
    const results =
        document.getElementById(
            "resultsContent"
        );
//
// Thithi query
//
if (type === "thithi")
{
    const monthType =
        document.getElementById(
            "thithiMonthType"
        ).value;

    const month =
        document.getElementById(
            "thithiMonth"
        ).value;

    const year =
        document.getElementById(
            "thithiYear"
        ).value;

    const paksham =
        document.getElementById(
            "paksham"
        ).value;

    const thithi =
        document.getElementById(
            "thithi"
        ).value;


    //
    // Make sure all selections were made
    //
    if (
        !monthType ||
        !year ||
        !month ||
        !paksham ||
        !thithi
    )
    {
        results.innerHTML =
            "<b>Please select all Thithi query options.</b>";

        return;
    }


    //
    // Thithi lookup is for both Chaandramaanam and sowramanam.
    //
    


    //
    // Show loading message
    //
    results.innerHTML =
        "<b>Reading Thithi data...</b>";


    //
    // Read Thithi CSV
    //
    fetch(DATA_FILES.thithi)
        .then(
            function(response)
            {
                if (!response.ok)
                {
                    throw new Error(
                        "Unable to read Thithi CSV: " +
                        response.url
                    );
                }

                return response.text();
            }
        )
        .then(
            function(csvText)
            {
                const rows =
                    parseCSV(csvText);


                //
                // Find matching Thithi rows
                //
                let matchingRows = [];

//
// Chaandramaanam lookup
//
if (monthType === "chaandramaanam")
{
    matchingRows =
        rows.filter(
            function(row)
            {
                return (
                    (row.othithi_varsham || "").trim() ===
                        year &&

                    (row.othithi_masam || "").trim() ===
                        month &&

                    (row.othithi_paksham || "").trim() ===
                        paksham &&

                    (row.othithi_thithi || "").trim() ===
                        thithi
                );
            }
        );
}

//
// Sowramanam lookup
//
else if (monthType === "sowramanam")
{
    //
    // Find the selected Sowramanam month
    //
    const sowraRows =
        CCYY_DATA.sowramanam.filter(
            function(row)
            {
                return (
                    (row.Varsham || "").trim() ===
                        year &&

                    (row.Masam || "").trim() ===
                        month
                );
            }
        );

    if (sowraRows.length === 0)
    {
        results.innerHTML =
            "<b>Unable to find Sowramanam month.</b>";

        return;
    }

    const sowraRow =
        sowraRows[0];

    //
    // Build Sowramanam start/end UTC dates
    //
    const sowraStart =
        new Date(
            Date.UTC(
                Number(
                    sowraRow["Start date"]
                        .toString()
                        .substring(0, 4)
                ),
                Number(
                    sowraRow["Start date"]
                        .toString()
                        .substring(4, 6)
                ) - 1,
                Number(
                    sowraRow["Start date"]
                        .toString()
                        .substring(6, 8)
                ),
                Number(sowraRow["Start hours"]),
                Number(sowraRow["Start mins"])
            )
        );

    const sowraEnd =
        new Date(
            Date.UTC(
                Number(
                    sowraRow["End date"]
                        .toString()
                        .substring(0, 4)
                ),
                Number(
                    sowraRow["End date"]
                        .toString()
                        .substring(4, 6)
                ) - 1,
                Number(
                    sowraRow["End date"]
                        .toString()
                        .substring(6, 8)
                ),
                Number(sowraRow["End hours"]),
                Number(sowraRow["End mins"])
            )
        );

    //
    // Find Thithis overlapping the
    // selected Sowramanam month.
    //
    matchingRows =
        rows.filter(
            function(row)
            {
                //
                // First match Paksham and Thithi
                //
                if (
                    (row.othithi_paksham || "").trim() !==
                        paksham ||

                    (row.othithi_thithi || "").trim() !==
                        thithi
                )
                {
                    return false;
                }

                //
                // Build Thithi start UTC date
                //
                const startDate =
                    row.othithi_start_date
                        .toString();

                const startYear =
                    Number(
                        startDate.substring(0, 4)
                    );

                const startMonth =
                    Number(
                        startDate.substring(4, 6)
                    ) - 1;

                const startDay =
                    Number(
                        startDate.substring(6, 8)
                    );

                const thithiStart =
                    new Date(
                        Date.UTC(
                            startYear,
                            startMonth,
                            startDay,
                            Number(
                                row.othithi_start_hour
                            ),
                            Number(
                                row.othithi_start_mins
                            )
                        )
                    );

                //
                // Build Thithi end UTC date
                //
                const endDate =
                    row.othithi_end_date
                        .toString();

                const endYear =
                    Number(
                        endDate.substring(0, 4)
                    );

                const endMonth =
                    Number(
                        endDate.substring(4, 6)
                    ) - 1;

                const endDay =
                    Number(
                        endDate.substring(6, 8)
                    );

                const thithiEnd =
                    new Date(
                        Date.UTC(
                            endYear,
                            endMonth,
                            endDay,
                            Number(
                                row.othithi_end_hour
                            ),
                            Number(
                                row.othithi_end_mins
                            )
                        )
                    );

                //
                // Interval overlap
                //
                return (
                    thithiStart < sowraEnd &&
                    thithiEnd > sowraStart
                );
            }
        );
}


                //
                // Build table rows
                //
                const resultRows =
                    matchingRows.map(
                        function(row)
                        {
                            const startDate =
                                csvUTCDate(
                                    row.othithi_start_date,
                                    row.othithi_start_hour,
                                    row.othithi_start_mins
                                );

                            const endDate =
                                csvUTCDate(
                                    row.othithi_end_date,
                                    row.othithi_end_hour,
                                    row.othithi_end_mins
                                );


                            //
                            // Skip invalid dates
                            //
                            if (
                                !startDate ||
                                !endDate
                            )
                            {
                                return null;
                            }


                    return [
                        getSelectedOptionText("paksham"),
                        getSelectedOptionText("thithi"),
                        formatLocalDateTime(startDate),
                        formatLocalDateTime(endDate)
                    ];
                        }
                    )
                    .filter(
                        function(row)
                        {
                            return row !== null;
                        }
                    );


                //
                // Display only Thithi information
                //
                //
// Get the descriptions displayed
// in the selected dropdowns.
//
const monthTypeText =
    getSelectedOptionText(
        "thithiMonthType"
    );

const yearText =
    getSelectedOptionText(
        "thithiYear"
    );

const monthText =
    getSelectedOptionText(
        "thithiMonth"
    );

const pakshamText =
    getSelectedOptionText(
        "paksham"
    );

const thithiText =
    getSelectedOptionText(
        "thithi"
    );


//
// Display query parameters
// followed by the results.
//
        results.innerHTML =
            "<p>" +
            "<b>" +
            (monthType === "sowramanam"
                ? "Sowramanam"
                : "Chaandramaanam") +
            " Thithi Query" +
            "</b>" +
            "</p>" +
        
            "<h3>Query Parameters</h3>" +
        
            "<table class='queryResultTable'>" +
        
            "<tr>" +
            "<th>Parameter</th>" +
            "<th>Selected</th>" +
            "</tr>" +
        
            "<tr>" +
            "<td>Year System</td>" +
            "<td>" +
            monthTypeText +
            "</td>" +
            "</tr>" +
        
            "<tr>" +
            "<td>Year</td>" +
            "<td>" +
            yearText +
            "</td>" +
            "</tr>" +
        
            "<tr>" +
            "<td>Month</td>" +
            "<td>" +
            monthText +
            "</td>" +
            "</tr>" +
        
            "<tr>" +
            "<td>Paksham</td>" +
            "<td>" +
            pakshamText +
            "</td>" +
            "</tr>" +
        
            "<tr>" +
            "<td>Thithi</td>" +
            "<td>" +
            thithiText +
            "</td>" +
            "</tr>" +
        
            "</table>" +
        
            createResultTable(
                "Thithi",
                [
                    "Paksham",
                    "Thithi",
                    "Started At",
                    "Ends At"
                ],
                resultRows
            );
                setQueryButton(false);
            }
        )
        .catch(
            function(error)
            {
                console.error(error);

                results.innerHTML =
                    "<b>Error reading Thithi data.</b>" +
                    "<br><br>" +
                    error.message;
            }
        );


    return;
}



    //
    // Calendar Date query
    //
    if (type === "date")
    {
        const selectedDate =
            document.getElementById(
                "calendarDate"
            ).value;


        //
        // Make sure a date was selected
        //
        if (!selectedDate)
        {
            results.innerHTML =
                "<b>Please select a calendar date.</b>";

            return;
        }


        //
        // Show a temporary loading message
        //
        results.innerHTML =
            "<b>Reading Panchangam data...</b>";


        //
        // Read all four CSV files
        //
        Promise.all(
    [
        fetch(DATA_FILES.thithi),
        fetch(DATA_FILES.nakshatram),
        fetch(DATA_FILES.yogam),
        fetch(DATA_FILES.karanam),

        fetch(DROPDOWN_FILES.thithi),
        fetch(DROPDOWN_FILES.paksham),
        fetch(DROPDOWN_FILES.nakshatram),
        fetch(DROPDOWN_FILES.yogam),
        fetch(DROPDOWN_FILES.karanam)
    ]
)
        .then(
            function(responses)
            {
                //
                // Check all four responses
                //
                responses.forEach(
                    function(response)
                    {
                        if (!response.ok)
                        {
                            throw new Error(
                                "Unable to read CSV file: " +
                                response.url
                            );
                        }
                    }
                );


                return Promise.all(
                    responses.map(
                        function(response)
                        {
                            return response.text();
                        }
                    )
                );
            }
        )
        .then(
            function(csvTexts)
            {
                const thithiRows =
                    parseCSV(csvTexts[0]);

                const nakshatramRows =
                    parseCSV(csvTexts[1]);

                const yogamRows =
                    parseCSV(csvTexts[2]);

                const karanamRows =
                    parseCSV(csvTexts[3]);

                const thithiDescriptions =
                    buildDescriptionMap(csvTexts[4]);
                
                const pakshamDescriptions =
                    buildDescriptionMap(csvTexts[5]);
                
                const nakshatramDescriptions =
                    buildDescriptionMap(csvTexts[6]);
                
                const yogamDescriptions =
                    buildDescriptionMap(csvTexts[7]);
                
                const karanamDescriptions =
                    buildDescriptionMap(csvTexts[8]);


                //
                // Process each dataset
                //
                const thithiResults =
                    processDateRows(
                        thithiRows,
                        "thithi",
                        thithiDescriptions,
                        pakshamDescriptions
                    );


                const nakshatramResults =
                    processDateRows(
                        nakshatramRows,
                        "nakshatram",
                        nakshatramDescriptions
                    );


                const yogamResults =
                    processDateRows(
                        yogamRows,
                        "yogam",
                        yogamDescriptions
                    );


                const karanamResults =
                    processDateRows(
                        karanamRows,
                        "karanam",
                        karanamDescriptions
                    );


                //
                // Build result page
                //
                const displayDate =
                    new Date(
                    selectedDate + "T00:00:00"
                    ).toLocaleDateString(
                    undefined,
                    {
                        year: "numeric",
                        month: "long",
                        day: "2-digit"
                    }
                );
                let html =
                    "<p>" +
                    "<b>Date:</b> " +
                    displayDate +
                    "</p>";


                


                //
                // Thithi
                //
                html +=
                    createResultTable(
                        "Thithi",
                        [
                            "Paksham",
                            "Thithi",
                            "Started At",
                            "Ends At"
                        ],
                        thithiResults
                    );


                //
                // Nakshatram
                //
                html +=
                    createResultTable(
                        "Nakshatram",
                        [
                            "Nakshatram",
                            "Started At",
                            "Ends At"
                        ],
                        nakshatramResults
                    );


                //
                // Yogam
                //
                html +=
                    createResultTable(
                        "Yogam",
                        [
                            "Yogam",
                            "Started At",
                            "Ends At"
                        ],
                        yogamResults
                    );


                //
                // Karanam
                //
                html +=
                    createResultTable(
                        "Karanam",
                        [
                            "Karanam",
                            "Started At",
                            "Ends At"
                        ],
                        karanamResults
                    );


                results.innerHTML =
                    html;
                setQueryButton(false);
            }
        )
        .catch(
            function(error)
            {
                console.error(error);


                results.innerHTML =
                    "<b>Error reading Panchangam data.</b>" +
                    "<br><br>" +
                    error.message;
            }
        );


        return;
    }


    //
    // Nakshatram query
    //
if (type === "nakshatram")
{
    const monthType =
        document.getElementById("nakshatramMonthType").value;

    const year =
        document.getElementById("nakshatramYear").value;

    const month =
        document.getElementById("nakshatramMonth").value;

    const nakshatram =
        document.getElementById("nakshatram").value;

    if (!monthType || !year || !month || !nakshatram)
    {
        results.innerHTML =
            "<b>Please select all Nakshatram query options.</b>";
        return;
    }

    const monthTypeText =
        getSelectedOptionText("nakshatramMonthType");

    const yearText =
        getSelectedOptionText("nakshatramYear");

    const monthText =
        getSelectedOptionText("nakshatramMonth");

    const nakshatramText =
        getSelectedOptionText("nakshatram");

    //
    // Find the selected month in the appropriate CCYY data.
    //
    const ccyyRows = CCYY_DATA[monthType] || [];

    const ccyyRow = ccyyRows.find(function(row)
    {
        return (
            (row.Varsham || "").trim() === year &&
            (row.Masam || "").trim() === month
        );
    });

    if (!ccyyRow)
    {
        results.innerHTML =
            "<b>Unable to find the selected Nakshatram month.</b>";
        return;
    }

    //
    // Get the exact start and end of the selected month.
    //
    const monthStart =
        csvUTCDate(
            ccyyRow["Start date"],
            ccyyRow["Start hours"],
            ccyyRow["Start mins"]
        );

    const monthEnd =
        csvUTCDate(
            ccyyRow["End date"],
            ccyyRow["End hours"],
            ccyyRow["End mins"]
        );

    if (!monthStart || !monthEnd)
    {
        results.innerHTML =
            "<b>Unable to determine the selected month dates.</b>";
        return;
    }

    results.innerHTML =
        "<b>Reading Nakshatram data...</b>";

    //
    // Read Nakshatram data.
    //
    fetch(DATA_FILES.nakshatram)
        .then(function(response)
        {
            if (!response.ok)
            {
                throw new Error("Unable to load Nakshatram data.");
            }

            return response.text();
        })

        .then(function(csvText)
        {
            const rows = parseCSV(csvText);

            //
            // Select the requested Nakshatram and find all
            // records overlapping the selected CCYY month.
            //
            const matchingRows = rows.filter(function(row)
            {
                if (
                    (row.onakshatram_nakshatram || "").trim()
                    !== nakshatram
                )
                {
                    return false;
                }

                const startDate =
                    csvUTCDate(
                        row.onakshatram_start_date,
                        row.onakshatram_start_hour,
                        row.onakshatram_start_mins
                    );

                const endDate =
                    csvUTCDate(
                        row.onakshatram_end_date,
                        row.onakshatram_end_hour,
                        row.onakshatram_end_mins
                    );

                if (!startDate || !endDate)
                {
                    return false;
                }

                //
                // Include records that overlap the month.
                // Exact endpoint touching is excluded.
                //
                return (
                    startDate < monthEnd &&
                    endDate > monthStart
                );
            });

            //
            // Build result rows.
            //
            const resultRows = matchingRows.map(function(row)
            {
                const startDate =
                    csvUTCDate(
                        row.onakshatram_start_date,
                        row.onakshatram_start_hour,
                        row.onakshatram_start_mins
                    );

                const endDate =
                    csvUTCDate(
                        row.onakshatram_end_date,
                        row.onakshatram_end_hour,
                        row.onakshatram_end_mins
                    );

                return [
                    nakshatramText,
                    formatLocalDateTime(startDate),
                    formatLocalDateTime(endDate)
                ];
            });

            //
            // Display query parameters and results.
            //
            let html =
                "<p><b>" +
                monthTypeText +
                " Nakshatram Query</b></p>" +

                "<h3>Query Parameters</h3>" +

                "<table class='queryResultTable'>" +

                "<tr>" +
                "<th>Parameter</th>" +
                "<th>Selected</th>" +
                "</tr>" +

                "<tr>" +
                "<td>Year System</td>" +
                "<td>" + monthTypeText + "</td>" +
                "</tr>" +

                "<tr>" +
                "<td>Year</td>" +
                "<td>" + yearText + "</td>" +
                "</tr>" +

                "<tr>" +
                "<td>Month</td>" +
                "<td>" + monthText + "</td>" +
                "</tr>" +

                "<tr>" +
                "<td>Nakshatram</td>" +
                "<td>" + nakshatramText + "</td>" +
                "</tr>" +

                "</table>";

            html += createResultTable(
                "Nakshatram Results",
                [
                    "Nakshatram",
                    "Started At",
                    "Ends At"
                ],
                resultRows
            );

            results.innerHTML = html;
            setQueryButton(false);
        })

        .catch(function(error)
        {
            console.error(error);

            results.innerHTML =
                "<b>Unable to load Nakshatram data.</b>";
        });

    return;
}
}



//
// Process one CSV dataset for the selected
// local calendar date.
//
function processDateRows(
    rows,
    type,
    valueDescriptions = null,
    pakshamDescriptions = null
)
{
    const selectedDate =
        document.getElementById(
            "calendarDate"
        ).value;


    const results = [];


    let startDateColumn;
    let endDateColumn;
    let startHourColumn;
    let startMinsColumn;
    let endHourColumn;
    let endMinsColumn;


    let valueColumn;
    let pakshamColumn = null;


    //
    // Identify columns for each CSV
    //
    if (type === "thithi")
    {
        startDateColumn =
            "othithi_start_date";

        endDateColumn =
            "othithi_end_date";

        startHourColumn =
            "othithi_start_hour";

        startMinsColumn =
            "othithi_start_mins";

        endHourColumn =
            "othithi_end_hour";

        endMinsColumn =
            "othithi_end_mins";

        valueColumn =
            "othithi_thithi";

        pakshamColumn =
            "othithi_paksham";
    }


    if (type === "nakshatram")
    {
        startDateColumn =
            "onakshatram_start_date";

        endDateColumn =
            "onakshatram_end_date";

        startHourColumn =
            "onakshatram_start_hour";

        startMinsColumn =
            "onakshatram_start_mins";

        endHourColumn =
            "onakshatram_end_hour";

        endMinsColumn =
            "onakshatram_end_mins";

        valueColumn =
            "onakshatram_nakshatram";
    }


    if (type === "yogam")
    {
        startDateColumn =
            "oyogam_start_date";

        endDateColumn =
            "oyogam_end_date";

        startHourColumn =
            "oyogam_start_hour";

        startMinsColumn =
            "oyogam_start_mins";

        endHourColumn =
            "oyogam_end_hour";

        endMinsColumn =
            "oyogam_end_mins";

        valueColumn =
            "oyogam_yogam";
    }


    if (type === "karanam")
    {
        startDateColumn =
            "okaranam_start_date";

        endDateColumn =
            "okaranam_end_date";

        startHourColumn =
            "okaranam_start_hour";

        startMinsColumn =
            "okaranam_start_mins";

        endHourColumn =
            "okaranam_end_hour";

        endMinsColumn =
            "okaranam_end_mins";

        valueColumn =
            "okaranam_karanam";
    }


    //
    // Process rows
    //
    rows.forEach(
    function(row)
    {
        //
        // Skip rows that do not contain
        // valid start/end date values
        //
        //
// Debug column names and values
//
console.log(
    "TYPE:",
    type
);

console.log(
    "START COLUMN:",
    startDateColumn,
    "VALUE:",
    row[startDateColumn]
);

console.log(
    "END COLUMN:",
    endDateColumn,
    "VALUE:",
    row[endDateColumn]
);

//
// Skip rows that do not contain
// valid start/end date values
//
if (
    !row[startDateColumn] ||
    !row[endDateColumn]
)
        {
            console.warn(
                "Skipping invalid " +
                type +
                " row:",
                row
            );

            return;
        }


        const startDate =
            csvUTCDate(
                row[startDateColumn],
                row[startHourColumn],
                row[startMinsColumn]
            );


            const endDate =
                csvUTCDate(
                    row[endDateColumn],
                    row[endHourColumn],
                    row[endMinsColumn]
                );

            if (
    !startDate ||
    !endDate
)
{
    console.warn(
        "Skipping invalid CSV row:",
        row
    );

    return;
}
//
// Does this interval overlap
// the selected LOCAL calendar date?
            //
console.log(
    type.toUpperCase() + " ROW:",
    row
);

console.log(
    type.toUpperCase() + " DATES:",
    startDate,
    endDate
);

console.log(
    "SELECTED DATE:",
    selectedDate
);


if (
    overlapsLocalDate(
        startDate,
        endDate,
        selectedDate
    )
)
{
    const startDisplay =
        formatLocalDateTime(
            startDate
        );

    const endDisplay =
        formatLocalDateTime(
            endDate
        );


                if (type === "thithi")
                {
                    results.push([
                        pakshamDescriptions.get(
                            (row[pakshamColumn] || "").trim()
                        ) || row[pakshamColumn],
                    
                        valueDescriptions.get(
                            (row[valueColumn] || "").trim()
                        ) || row[valueColumn],
                    
                        startDisplay,
                        endDisplay
                    ]);
                    
                }
                else
                {
                    if (type === "nakshatram" ||
                        type === "yogam" ||
                        type === "karanam"
                    )
                    {
                        results.push([
                            valueDescriptions.get(
                                (row[valueColumn] || "").trim()
                            ) || row[valueColumn],
                
                            startDisplay,
                            endDisplay
                        ]);
                    }
                    else
                    {
                        results.push([
                            row[valueColumn],
                            startDisplay,
                            endDisplay
                        ]);
                    }
                }
            }
        }
    );


    return results;
}
