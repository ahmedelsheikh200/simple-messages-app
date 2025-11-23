const path = require ('path');
const filepath = path.join(__dirname , "../data",'messages.json')
const fs = require ('fs') ;

exports.getNewMessage = (req , res)=>{
    res.render ('new', {title : " Add new message"});
}
 

exports.postNewMessage = (req, res) => {
    
    const newMessage = {
        user: req.body.user,
        message: req.body.message,
        date: new Date().toLocaleString('en-GB')
    };

    fs.readFile(filepath, 'utf-8', (err, data) => {

        let messages = [];

        // If file does NOT exist, create empty array
        if (err && err.code === "ENOENT") {
            messages = [];
        } else {
            messages = JSON.parse(data);
        }

        // Add new message
        messages.push(newMessage);

        // Save updated list
        fs.writeFile(filepath, JSON.stringify(messages), (err) => {
            if (err) {
                console.error('Error writing to file:', err);
                return res.status(500).send("Could not save message");
            }

            res.redirect('/');
        });
    });
};




