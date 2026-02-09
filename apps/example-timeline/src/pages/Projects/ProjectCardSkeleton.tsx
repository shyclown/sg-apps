import React from "react";
import {
  Card,
  CardActions,
  CardContent,
  Grid,
  IconButton,
  Skeleton,
  Typography,
} from "@mui/material";
import { MoreHoriz } from "@mui/icons-material";

export const ProjectCardSkeleton = () => {
  return (
    <Grid item xs={8} sm={8} md={8}>
      <Card variant="outlined" raised>
        <CardContent>
          <CardContent>
            <Skeleton>
              <Typography variant="caption">the-project-url</Typography>
            </Skeleton>
            <Skeleton>
              <Typography variant="h4">Default text for title</Typography>
            </Skeleton>
            <Skeleton>
              <Typography variant="body1" component="p">
                This is description for the card This is description for the
                card This is description for the card
              </Typography>
            </Skeleton>
          </CardContent>
          <CardActions>
            <Skeleton>
              <IconButton>
                <MoreHoriz />
              </IconButton>
            </Skeleton>
          </CardActions>
        </CardContent>
      </Card>
    </Grid>
  );
};
