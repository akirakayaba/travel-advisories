import {
    Typography,
    Divider,
} from '@mui/material';
const Alert = ({alert}) => {
 
  if (!alert) return (<></>); // Render an empty fragment

  return (<>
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

    
  </>);
};

export default Alert;