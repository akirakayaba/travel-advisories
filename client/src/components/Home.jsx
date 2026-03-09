import {
    Paper,
    CardHeader,
    CardContent,
    Fab
} from '@mui/material';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder'; // Border - Unbookmarked status (default)
import BookmarkIcon from '@mui/icons-material/Bookmark'; // Filled - Bookmarked stauts
import Alert from "./Alert"
import Search from "./Search";
import { useState, useEffect } from "react"
import * as api from "../util/api"
import logo from "../assets/travel.png";

const Home = (props) => {

    const [alerts, setAlerts] = useState([]);
     //const [setAlerts] = useState([]);


    useEffect(() => {
    const loadAlerts = async () => {
      let result = await api.alerts.getSearchData();
      setAlerts(result);
      props.log(`${result.length} alerts loaded`);
    }
    loadAlerts();
    }, []);

    const [selectedAlert, setSelectedAlert] = useState();

    return (<>
       <Paper elevation={4} sx={{ marginTop: "0.5em" }}>
            <img src={logo} style={{ width: "40%", maxWidth: "200px", margin: "1em" }} />
            <CardHeader title="Travel Alerts" />
            <CardContent>
                <Search alerts={alerts} onSelection={setSelectedAlert} />
            </CardContent>
        </Paper>

         <Paper elevation={4} sx={{ marginTop: "0.5em" }}>
            <Alert alert={selectedAlert} />
         </Paper>

        {selectedAlert && (
        <Fab color="primary" onClick={async () =>{ 
        
        if (!selectedAlert?._id) return; 
        //calls and log the alert object
        await api.alerts.toggleBookmark(selectedAlert._id, !selectedAlert.bookmarked); 
        //console.log(updated.bookmarked)
        //console.log(`selected alert bookmark value was : ${selectedAlert.bookmarked}`)
        //update the UI
        setSelectedAlert({ ...selectedAlert, bookmarked: !selectedAlert.bookmarked });
        setAlerts(prevAlerts => 
        prevAlerts.map(alert => 
        alert._id === selectedAlert._id 
        ? { ...alert, bookmarked: !alert.bookmarked } 
        : alert
        )
        );
        //console.log(`selected alert bookmark value is : ${selectedAlert.bookmarked}`)
    }}
        sx={{ zIndex: 100, border: "2px solid #e1e1e1", position: "absolute", bottom: "1em", right: "1em" }}>
          
        { selectedAlert?.bookmarked ? <BookmarkIcon/> : <BookmarkBorderIcon/>}
            
        </Fab>
        )}
        
    </>);
};

export default Home;