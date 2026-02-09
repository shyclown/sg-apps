import InfiniteViewer from "react-infinite-viewer";
import { FC, HTMLAttributes, useEffect, useRef, useState } from "react";

import styled from "styled-components";
import Moveable from "react-moveable";
import { IconButton } from "@mui/material";
import { RedoOutlined } from "@mui/icons-material";

const End: FC<HTMLAttributes<HTMLDivElement>> = (props) => {
  return <div {...props}>Point</div>;
};

type CanvasElement = HTMLDivElement;

const getTranslate = (transformValue: string) => {
  let regex = /translate\(([^)]+)\)/;
  let matches = transformValue.match(regex);
  if (matches && matches[1]) {
    let values = matches[1].split(",").map((value) => parseFloat(value.trim()));
    return {
      x: values[0],
      y: values[1],
    };
  }
  return {
    x: 0,
    y: 0,
  };
};

const getUpdateTranslate3d = (
  transformValue: string,
  distanceX: number,
  distanceY: number,
) => {
  console.log("getUpdateTranslate3d =>", transformValue);

  let regex = /translate3d\(([^)]+)\)/;
  let matches = transformValue.match(regex);
  if (matches && matches[1]) {
    let values = matches[1].split(",").map((value) => parseFloat(value.trim()));

    // 3. Edit the values
    values[0] += distanceX; // Modify the x-axis value (for example, increment by 10)
    values[1] += distanceY; // Modify the y-axis value (for example, increment by 20)
    values[2] += 0; // Modify the z-axis value (for example, increment by 30)

    // 4. Update the 'transform' property
    let newTranslate3d = `translate3d(${values.join(", ")})`;
    console.log("new => ", transformValue.replace(regex, newTranslate3d));
    return transformValue.replace(regex, newTranslate3d);
  }
};

export const CanvasView = () => {
  const viewerRef = useRef<InfiniteViewer>(null);

  const [addingArrow, setAddingArrow] = useState<boolean>(false);

  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => {
      viewerRef.current!.scrollCenter();
    }, 100);
  }, []);

  const scrollOptions = {
    container: () => viewerRef.current!.getContainer(),
    threshold: 20,
    getScrollPosition: () => {
      return [
        viewerRef.current!.getScrollLeft({ absolute: true }),
        viewerRef.current!.getScrollTop({ absolute: true }),
      ];
    },
  };

  const [dragged, setDragged] = useState(false);

  const [selected, useSelected] = useState<null | string>(null);

  console.log(addingArrow);

  const arrowState = () => {};

  const [elements, setElements] = useState<{ x: number; y: number }[]>([]);

  const addElement: (cord: { x: number; y: number }) => void = (cord) => {
    const placement = document.getElementById("place");
    const div = document.createElement("div");
    div.className = "target target-" + new Date().getTime();
    div.textContent = "Test";
    div.setAttribute("style", `transform: translate(${cord.x}px, ${cord.y}px)`);
    placement?.appendChild(div);
  };

  const renderElement = (cord: { x: number; y: number }) => {
    console.log(cord, getUpdateTranslate3d("", cord.x, cord.y));

    return (
      <div
        key={cord.x + cord.y}
        style={{ transform: getUpdateTranslate3d("", cord.x, cord.y) }}
        className={`target target-12`}
        onMouseDown={(e) => {
          console.log(e);
          e.stopPropagation();
          useSelected("target-12");
        }}
      >
        Target
      </div>
    );
  };

  const handleClick = (event) => {
    if (addingArrow) {
      console.log("Adding", addingArrow);
      if (viewportRef.current) {
        const rect = viewportRef.current.getBoundingClientRect();
        const componentCenterX = rect.left + rect.width / 2;
        const componentCenterY = rect.top + rect.height / 2;

        const clickX = event.clientX;
        const clickY = event.clientY;

        const relativeX = clickX - componentCenterX;
        const relativeY = clickY - componentCenterY;

        console.log(`Relative Position: X: ${relativeX}, Y: ${relativeY}`);
        addElement({ x: relativeX, y: relativeY });
      }
      setAddingArrow(false);
    }
  };

  return (
    <div onClick={(e) => handleClick(e)}>
      <IconButton>
        <RedoOutlined onClick={() => setAddingArrow(true)} />
      </IconButton>

      <StyledInfiniteViewer>
        <InfiniteViewer
          ref={viewerRef}
          onDrag={(e) => {
            console.log("dragged", e);
          }}
          className="infinite-react"
          displayHorizontalScroll={true}
          displayVerticalScroll={true}
          useNativeDriver={!dragged}
          onDragStart={(e) => {
            if (dragged) {
              e.preventDrag();
            }
          }}
          onPinchStart={(e) => {
            console.log("pinchStart", e);
            if (dragged) {
              e.stop();
            }
          }}
          useAutoZoom={!dragged}
          useWheelScroll={!dragged}
          useMouseDrag={!dragged}
          maxPinchWheel={10}
          zoomRange={[0.1, 10]}
        >
          <div
            ref={viewportRef}
            id={"place"}
            className="viewport"
            style={{
              width: "400px",
              height: "400px",
              border: "1px solid #ccc",
            }}
          >
            {elements.map(({ x, y }) => renderElement({ x, y }))}

            <div className={`target target-1`}>Target 1</div>
            <div className={`target target-2`}>Target 2</div>

            <Moveable
              key={document.getElementsByClassName("target").length}
              onChangeTargets={(e) => {
                console.log(e);
              }}
              individualGroupable={true}
              useAccuratePosition={true}
              scrollable={true}
              scrollOptions={scrollOptions}
              target={".target"}
              draggable={true}
              resizable={true}
              edgeDraggable={true}
              edge={["w", "e"]}
              onDragStart={() => setDragged(true)}
              onDrag={(e) => {
                e.target.style.transform = e.transform;
              }}
              onDragEnd={() => {
                setDragged(false);
              }}
              onResize={(e) => {
                e.target.style.width = `${e.width}px`;
                e.target.style.height = `${e.height}px`;
                e.target.style.transform = e.drag.transform;
              }}
              padding={{ left: 10, right: 10, bottom: 10, top: 10 }}
              onRender={(e) => {
                e.target.style.cssText += e.cssText;
              }}
              onScroll={({ direction }) => {
                viewerRef.current!.scrollBy(
                  direction[0] * 10,
                  direction[1] * 10,
                );
              }}
              individualGroupableProps={(element) => {
                // if (!element!.classList.contains(selected || "false")) {
                //   return {
                //     resizable: false,
                //     draggable: false,
                //   };
                // } else {
                //   return {
                //     resizable: true,
                //     draggable: true,
                //   };
                // }
              }}
            />
          </div>
        </InfiniteViewer>
      </StyledInfiniteViewer>
    </div>
  );
};

const StyledInfiniteViewer = styled(InfiniteViewer)`
  width: 100%;
  height: calc(100%);
  overflow: hidden;
  .target {
    position: absolute;
    width: 100px;
    height: 100px;
    top: 150px;
    left: 100px;
    line-height: 100px;
    text-align: center;
    background: var(--color-yellow);
    color: #333;
    font-weight: bold;
    box-sizing: border-box;

    border: var(--border-width) solid var(--color-black);
    box-shadow: 6px 6px 0px 0px var(--color-black);
    border-radius: var(--border-radius);
    overflow: hidden;
  }
  div.moveable-origin {
    display: none;
  }

  .infinite-react {
    width: 100%;
    height: 100%;
    background-color: #eaeaea;
  }

  .wrap {
    width: 100%;
    height: 100%;
  }
`;
