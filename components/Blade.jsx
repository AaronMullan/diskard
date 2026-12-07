/* eslint-disable max-len */
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import useMediaQuery from '../hooks/useMediaQuery';
import randomBorderRadiusGenerator from '../utils/randomBorderRadiusGenerator';

export default function Blade({
  image, headline, text, reverse, bladeStyles, altText = 'alternate text required',
}) {
  const shouldReverse = reverse ? 'row-reverse' : 'row';
  const isDesktop = useMediaQuery('(min-width: 960px)');
  const flexDirection = isDesktop ? shouldReverse : 'column';
  const desktopJustification = reverse ? 'right' : 'left';
  // Random values differ between server and client, so the first render uses a
  // fixed shape and the blobs are randomized after mount to avoid a hydration mismatch.
  const [radii, setRadii] = useState({ background: '50%', other: '50%', image: '50%' });
  useEffect(() => {
    setRadii({
      background: randomBorderRadiusGenerator(),
      other: randomBorderRadiusGenerator(),
      image: randomBorderRadiusGenerator(),
    });
  }, []);
  const imageSize = isDesktop ? 350 : 250;
  const backGroundSize = isDesktop ? '300px' : '250px';

  return (
    <div style={{
      color: '#525254',
      display: 'flex',
      justifyContent: 'center',
      flexDirection,
      width: '100%',
      // margin: '2rem 0 0',
      padding: '2rem 0 0',
      boxShadow: 'rgba(149, 157, 165, 0.05) 0px 8px 24px',
      ...bladeStyles,
    }}
    >
      <div style={{
        maxWidth: '1200px',
        display: 'flex',
        flexDirection,
      }}
      >
        <div style={{
          width: isDesktop ? '50%' : 'auto',
          position: 'relative',
          display: 'flex',
          justifyContent: isDesktop ? desktopJustification : 'center',
          alignItems: 'center',
          borderRadius: '.15rem',
          padding: '48px',
        }}
        >
          <div style={{
            position: 'absolute',
            height: backGroundSize,
            width: backGroundSize,
            background: '#00bcaa',
            zIndex: -2,
            borderRadius: radii.other,
          }}
          />
          <div style={{
            position: 'absolute',
            height: backGroundSize,
            width: backGroundSize,
            background: '#F5B587',
            zIndex: -1,
            borderRadius: radii.background,
          }}
          />
          <Image
            src={image}
            width={imageSize}
            height={imageSize}
            alt={altText}
            style={{
              borderRadius: radii.image,
            }}
          />
        </div>
        <div style={{
          padding: isDesktop ? '48px' : '16px',
          width: isDesktop ? '50%' : 'auto',
          textAlign: 'left',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
        >
          <h3>{headline}</h3>
          <p>{text}</p>
        </div>
      </div>
    </div>

  );
}
