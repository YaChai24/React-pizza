import React from "react"
import ContentLoader from "react-content-loader"


export const Loader = () => (
  <ContentLoader 
  className="pizza-block"
    speed={2}
    width={280}
    height={500}
    viewBox="0 0 280 500"
    backgroundColor="#f0f0f0"
    foregroundColor="#ecebeb"
  >
   <circle cx="577" cy="239" r="20" /> 
    <circle cx="131" cy="145" r="119" /> 
    <rect x="2" y="290" rx="10" ry="10" width="280" height="20" /> 
    <rect x="1" y="328" rx="10" ry="10" width="280" height="88" /> 
    <rect x="6" y="442" rx="10" ry="10" width="95" height="26" /> 
    <rect x="126" y="434" rx="20" ry="20" width="152" height="45" />
  </ContentLoader>
)

