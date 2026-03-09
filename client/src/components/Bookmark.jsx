import React from "react";
import * as api from "../util/api"
import { useState, useEffect } from "react";
import { Paper, Typography, Box, Divider } from "@mui/material";

const Bookmark = (props) => {
  const [alerts, setAlerts] = useState([]);
       //const [setAlerts] = useState([]);
  
  
      useEffect(() => {
      const loadAlerts = async () => {
        let result = await api.alerts.getBookmarkedAlerts();
        setAlerts(result);
        props.log?.(`${result.length} bookmarked alerts loaded`);
      }
      loadAlerts();
      }, []);

  return (
    <Box sx={{ marginTop: "0.5em" }}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Bookmarks
      </Typography>

      {alerts.length === 0 ? (
        <Typography>No bookmarked alerts.</Typography>
      ) : (
        alerts.map((alert) => (
          <Paper
            key={alert._id}
            elevation={3}
            sx={{ padding: "1em", marginBottom: "0.5em" }}
          >
            <Typography variant="h5">{`(${alert.country_code}) ${alert.country_name}`}</Typography>

            <Typography variant="h6" color="textSecondary">
              {alert.region} - {alert.sub_region}
            </Typography>

            <Divider variant='middle'></Divider>

            <Typography variant="h6">{alert.advisory ? alert.advisory : "No Advisory Provided"}</Typography>

            

            <Typography variant="subtitle1" color="textSecondary">
              <Divider variant='middle'></Divider>
              {alert.date}
            </Typography>
          </Paper>
        ))
      )}
    </Box>
  );
};

export default Bookmark;
