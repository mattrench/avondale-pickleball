
export async function getSheets() {
    await fetch("https://docs.google.com/spreadsheets/d/e/2PACX-1vRhqLsmFIvQEBWrGBZIiUhyzZqjX5hLNY4CkGF-gkcbIEZ1w7OQUSvx_SF242a7tdkONC_J80ca2VHq/pub?gid=0&single=true&output=csv",{
        method: 'GET',
    }).then((response) => {
        if(!response.ok) {
            throw new Error("Not gotten, status code: " + response.status);
        }
        else {
            response.text().then((result)  => {
                return result;
            })
        }
    }).catch((error) => {
        alert(error);
    });
}