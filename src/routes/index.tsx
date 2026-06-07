import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harshal Nikesh Chopda — CS Undergrad · ML, CV, Robotics" },
      {
        name: "description",
        content:
          "Portfolio of Harshal Nikesh Chopda — Computer Science undergraduate working with YOLOv8, ROS2, OpenCV, C++ and Python across ML, computer vision, robotics and full stack projects.",
      },
      { property: "og:title", content: "Harshal Nikesh Chopda — Portfolio" },
      {
        property: "og:description",
        content:
          "CS undergrad building ML, computer vision, robotics and embedded systems.",
      },
    ],
  }),
  component: Portfolio,
});
