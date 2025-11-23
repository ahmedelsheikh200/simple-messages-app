const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, "../data", "messages.json");

exports.getIndex = (req, res) => {

    fs.readFile(filePath, "utf-8", (err, data) => {

        
        if (err && err.code === "ENOENT") {
            return res.render("main", {
                title: "Message Board",
                messages: []
            });
        }

        
        if (err) {
            console.error("Error reading file:", err);
            return res.status(500).send("Error loading messages");
        }

    
        if (data.trim().length === 0) {
            return res.render("main", {
                title: "Message Board",
                messages: []
            });
        }

       
        const messages = JSON.parse(data);

        return res.render("main", {
            title: "Message Board",
            messages
        });
    });
};
