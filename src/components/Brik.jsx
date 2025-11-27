import React from "react";
import {
  BackgroundImage,
  Button,
  Flex,
  Text,
  ThemeContextProvider,
  Box,
  Image,
  Grid,
} from "@koadz/core";

function RestaurantBrik({ data, theme }) {
  let bgData,
    headlineData,
    subtextData,
    dishesListData,
    primaryButtonData,
    secondaryButtonData,
    imageCollageData;
    

  // Extract data following the pattern from uploaded codes
  data?.data?.forEach((ele) => {
    if (ele?.content?.for === "background") bgData = ele;
    if (ele?.content?.for === "headline") headlineData = ele;
    if (ele?.content?.for === "subtext") subtextData = ele;
    if (ele?.content?.for === "dishesList") dishesListData = ele;
    if (ele?.content?.for === "primaryButton") primaryButtonData = ele;
    if (ele?.content?.for === "secondaryButton") secondaryButtonData = ele;
    if (ele?.content?.for === "imageCollage") imageCollageData = ele;
   
  });

  
  let cardAlignment, bgOverlay, gridRatio, imagePosition;
  data?.settings?.forEach((setting) => {
    if (setting?.label === "Button Alignment") cardAlignment = setting?.value;
    if (setting?.label === "Background Overlay") bgOverlay = setting?.value;
    if (setting?.label === "Grid ratio") gridRatio = setting?.value;
    if (setting?.label === "Image Position") imagePosition = setting?.value;
  });

  gridRatio = gridRatio?.split(":") || ["6", "6"];

  const getMargin = (margin) => {
    if (!margin) return {};
    const m = margin.split(" ");
    return { mt: m[0], mr: m[1], mb: m[2], ml: m[3] };
  };

  const getPadding = (padding) => {
    if (!padding) return {};
    const p = padding.split(" ");
    return { pt: p[0], pr: p[1], pb: p[2], pl: p[3] };
  };

  const getColor = (color) => {
    if (!color) return theme?.colors?.gray?.[7];
    if (["primary", "secondary", "tertiary"].includes(color))
      return theme?.colors?.[color]?.[6];
    if (color === "white" || color === "black") return theme?.[color];
    return color;
  };

  const getBorderStyles = (bdrObj) => {
    if (!bdrObj) return {};
    return {
      border: `solid ${getColor(bdrObj?.color)}`,
      borderWidth: bdrObj?.size?.replace(/\b\d+\b/g, "$&px"),
      borderRadius: bdrObj?.radius?.replace(/\b\d+\b/g, "$&px"),
    };
  };

 
  
const collageImages = imageCollageData?.content?.value?.[0] || imageCollageData?.content?.value || [];
  // FIXED: Properly extract images from the grouped data structure
  const imgStyles = imageCollageData?.groupStyles?.[0];
  
  // Get the first array of images from the value
  
  console.log('Collage Images:', collageImages); // Debug log

  return (
    <ThemeContextProvider theme={theme}>
      <Box style={{ position: "relative", width: "100%" }}>
        {/* Main Background Container - Following Brik pattern */}
        <BackgroundImage
          id={bgData?.id}
          src={
     bgData?.content?.src &&
     bgData?.display !== "none"
    ? bgData?.content?.src
    : bgData?.content?.src || ""
}
          w={bgData?.style?.width}
        h={bgData?.style?.height}
style={{
  minHeight: bgData?.style?.minHeight || "100vh",
}}

          fit={bgData?.style?.fit || "cover"}
          {...getMargin(bgData?.style?.margin)}
                    {...getPadding(bgData?.style?.padding)}
          styles={{
            root: {
              backgroundColor: getColor(bgData?.style?.backgroundColor) || theme?.white,
              position: "relative",
            },
          }}
        >
          {/* Overlay following the pattern */}
        /*  {data?.settings[1]?.value && (
  <Box
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor:
        "rgba(0, 0, 0, 0.4)",
      pointerEvents: "none",   // 👈 prevents blocking clicks on headline/buttons
      zIndex: 0.5,             // 👈 keeps it between background (0) and content (2)
      transition: "background-color 0.3s ease", // optional fade-in smoothness
    }}
  />
)}



          <Grid 
            justify="center" 
            align="center" 
            gutter="xl"
            style={{ 
              position: "relative", 
              zIndex: 2,
             minHeight: "inherit",
            }}
          >
            {/* Left Section - Text Content */}
            <Grid.Col 
              span={{ 
                base: 12, 
                md: parseInt(gridRatio[0]) 
              }}
              order={imagePosition === "right" ? 1 : 0}
            >
              <Box
                p={{ base: "2rem", md: "4rem" }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  height: "100%",
                }}
              >
                {headlineData?.display !== "none" && (
                  <Text
                    id={headlineData?.id}
                    {...getMargin(headlineData?.style?.margin)}
                    {...getPadding(headlineData?.style?.padding)}
                    fz={
                      headlineData?.style?.font?.size
                     
                    }
                    c={getColor(headlineData?.style?.font?.color) || theme?.white}
                    fw={headlineData?.style?.font?.weight || "700"}
                    ta={{ base: "center", md: "left" }}
                    ff={headlineData?.style?.font?.family || theme?.fontFamily}
                    mb="1.5rem"
                  >
                    {headlineData?.content?.value}
                  </Text>
                )}

                {subtextData?.display !== "none" && (
  <Text
    id={subtextData?.id}
    {...getMargin(subtextData?.style?.margin)}
    {...getPadding(subtextData?.style?.padding)}
    fz={subtextData?.style?.font?.size}
    c={getColor(subtextData?.style?.font?.color) || theme?.white}
    fw={subtextData?.style?.font?.weight || "700"}
    ta={{ base: "center", md: "left" }}
    ff={subtextData?.style?.font?.family || theme?.fontFamily}
    mb="1rem"
  >
    {subtextData?.content?.value}
  </Text>
)}


                {dishesListData?.display !== "none" && (
                  <Flex
                    id={dishesListData?.id}
                    direction="column"
                    gap="sm"
                    mb="2rem"
                  >
                    {dishesListData?.content?.value?.map((item, index) => (
                      <Text
                        key={index}
                        fz={
                          dishesListData?.style?.font?.size
                          }
                        c={getColor(dishesListData?.style?.font?.color) || theme?.white}
                        {...getMargin(dishesListData?.style?.margin)}
                        {...getPadding(dishesListData?.style?.padding)}
                        fw={dishesListData?.style?.font?.weight || "500"}
                        ta={{ base: "center", md: "left" }}
                        ff={dishesListData?.style?.font?.family || theme?.fontFamily}
                        py="0.25rem"
                      >
                        {item}
                      </Text>
                    ))}
                  </Flex>
                )}

                <Flex
                  direction={{ base: "column", sm: "row" }}
                  justify={{ base: "center", sm: cardAlignment || "flex-start" }}
                  align="center"
                  gap="1rem"
                  wrap="wrap"
                >
                 {primaryButtonData?.display !== "none" && (
					
  <Button
    id={primaryButtonData?.id}
    bg={getColor(primaryButtonData?.style?.backgroundColor) || theme?.white}
    c={getColor(primaryButtonData?.style?.font?.color) || theme?.colors?.secondary?.[6]}
    radius={primaryButtonData?.style?.border?.radius || "25px"}
    fw={primaryButtonData?.style?.font?.weight || "600"}
    href={primaryButtonData?.content?.link}
    fz={primaryButtonData?.style?.font?.size}
    ta={primaryButtonData?.style?.font?.textAlign || "center"}
    w={primaryButtonData?.style?.width || "auto"}
    h={primaryButtonData?.style?.height || "50px"}
      styles={{
                        root: {
                          ...getBorderStyles(primaryButtonData?.style?.border),
                        },
                      }}
    {...getMargin(primaryButtonData?.style?.margin)}
    {...getPadding(primaryButtonData?.style?.padding)}
    variant={primaryButtonData?.style?.variant || "filled"}
  >
    {primaryButtonData?.content?.value}
  </Button>
)}

                  {secondaryButtonData?.display !== "none" && (
  <Button
    id={secondaryButtonData?.id}
    size="lg"
    bg={getColor(secondaryButtonData?.style?.backgroundColor) || "transparent"}
    c={getColor(secondaryButtonData?.style?.font?.color) || theme?.white}
    s={secondaryButtonData?.style?.font?.size}
    radius={secondaryButtonData?.style?.border?.radius || "25px"}
    fz={secondaryButtonData?.style?.font?.size}
    fw={secondaryButtonData?.style?.font?.weight || "600"}
    href={secondaryButtonData?.content?.link}
    ta={secondaryButtonData?.style?.alignment || "center"}
    w={secondaryButtonData?.style?.width || "auto"}
    h={secondaryButtonData?.style?.height || "50px"}
     styles={{
                        root: {
                          ...getBorderStyles(secondaryButtonData?.style?.border),
                        },
                      }}
    px={secondaryButtonData?.style?.padding ? getPadding(secondaryButtonData.style.padding).pl : "2rem"}
    py={secondaryButtonData?.style?.padding ? getPadding(secondaryButtonData.style.padding).pt : "0.75rem"}
    variant={secondaryButtonData?.style?.variant || "filled"}
  >
    {secondaryButtonData?.content?.value}
  </Button>
)}
                </Flex>
              </Box>
            </Grid.Col>

            {/* Right Section - Image Collage */}
           {/* Right Section - Image Collage */}
<Grid.Col
  span={{ base: 12, md: parseInt(gridRatio[1]) }}
  order={imagePosition === "right" ? 0 : 1}
>
  <Box
  {...getPadding(imgStyles.padding)}
    {...getMargin(imgStyles?.margin)}

    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      width: "100%",
        ...getBorderStyles(imgStyles.border),
    }}
  >
    {imageCollageData?.display !== "none" && (
      <Box
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          width: "100%",
        }}
      >
        {(() => {
          let images = imageCollageData?.content?.value || [];
          if (Array.isArray(images[0])) images = images.flat();

          // Only include visible images
          images = images.filter(img => img.display !== "none" && img.src);

          const rows = [];
          for (let i = 0; i < images.length; i += 2) {
            rows.push(images.slice(i, i + 2));
          }

          return rows.map((row, rowIdx) => (
            <Box
              key={rowIdx}
              style={{
                display: "flex",
                justifyContent:
                  row.length === 1 ? "center" : "space-between",
                gap: "1rem",
                width: "100%",
                maxWidth: "800px",
				  flexWrap: "wrap",
              }}
            >
              {row.map((img, idx) => (
                <Box
                  key={idx}
                  style={{
                    borderRadius: imgStyles?.border?.radius || "12px",
                    overflow: "hidden",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
					flex: row.length === 1 ? "0 auto" : 1,
          maxWidth: row.length === 1 ? "50%" : "100%",
                  }}
                >
                  <img
                    src={img?.src}
                    alt={img?.label || `restaurant-${idx}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: imgStyles?.fit || "cover",
                      transition: "transform 0.3s ease"
                    }}
                   
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.03)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                </Box>
              ))}
            </Box>
          ));
        })()}
      </Box>
    )}
  </Box>
</Grid.Col>

          </Grid>
        </BackgroundImage>
      </Box>
    </ThemeContextProvider>
  );
}

export default RestaurantBrik;