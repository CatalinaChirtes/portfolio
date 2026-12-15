import { Component } from '@angular/core';

export interface PolaroidPhoto {
  src: string;
  caption: string;
  alt: string;
  left: string;
  top: string;
  width: string;
  rotate: string;
  tapeLeft: string;
  tapeRotate: string;
  mobileX: string;
  mobileY: string;
}

@Component({
  selector: 'app-off-track-section',
  templateUrl: './off-track-section.component.html',
  host: { class: 'block' },
})
export class OffTrackSectionComponent {
  readonly polaroids: readonly PolaroidPhoto[] = [
    {
      src: 'off-track/travel.jpg',
      caption: 'traveling',
      alt: 'Travel memories',
      left: '0%',
      top: '0px',
      width: '300px',
      rotate: '-5deg',
      tapeLeft: '30%',
      tapeRotate: '5deg',
      mobileX: '-4px',
      mobileY: '-8px',
    },
    {
      src: 'off-track/parrot.jpg',
      caption: 'winnie',
      alt: 'Winnie the cockatiel',
      left: '22%',
      top: '60px',
      width: '280px',
      rotate: '4deg',
      tapeLeft: '35%',
      tapeRotate: '-5deg',
      mobileX: '4px',
      mobileY: '26px',
    },
    {
      src: 'off-track/plants.jpg',
      caption: 'plants',
      alt: 'Houseplants collection',
      left: '44%',
      top: '0px',
      width: '300px',
      rotate: '-3deg',
      tapeLeft: '40%',
      tapeRotate: '5deg',
      mobileX: '6px',
      mobileY: '-4px',
    },
    {
      src: 'off-track/badminton.jpg',
      caption: 'badminton',
      alt: 'Badminton club',
      left: '68%',
      top: '40px',
      width: '280px',
      rotate: '6deg',
      tapeLeft: '45%',
      tapeRotate: '-5deg',
      mobileX: '-6px',
      mobileY: '32px',
    },
    {
      src: 'off-track/baking.jpg',
      caption: 'baking',
      alt: 'Homemade baking',
      left: '8%',
      top: '345px',
      width: '280px',
      rotate: '-6deg',
      tapeLeft: '50%',
      tapeRotate: '5deg',
      mobileX: '-5px',
      mobileY: '-10px',
    },
    {
      src: 'off-track/hackathon.jpg',
      caption: 'hackathons',
      alt: 'HackTM 2025 hackathon',
      left: '32%',
      top: '385px',
      width: '300px',
      rotate: '3deg',
      tapeLeft: '55%',
      tapeRotate: '-5deg',
      mobileX: '5px',
      mobileY: '22px',
    },
    {
      src: 'off-track/concerts.jpg',
      caption: 'concerts',
      alt: 'Live concerts',
      left: '56%',
      top: '360px',
      width: '280px',
      rotate: '-4deg',
      tapeLeft: '30%',
      tapeRotate: '5deg',
      mobileX: '4px',
      mobileY: '-12px',
    },
    {
      src: 'off-track/cats.jpg',
      caption: 'țiți & miți',
      alt: 'Cats Țiți and Miți',
      left: '78%',
      top: '330px',
      width: '260px',
      rotate: '5deg',
      tapeLeft: '35%',
      tapeRotate: '-5deg',
      mobileX: '-4px',
      mobileY: '28px',
    },
  ];

  readonly interests: ReadonlyArray<{ label: string; outlined: boolean }> = [
    { label: 'traveling', outlined: false },
    { label: 'reading', outlined: true },
    { label: 'baking', outlined: false },
    { label: 'music', outlined: true },
    { label: 'f1', outlined: false },
    { label: 'movies', outlined: true },
    { label: 'badminton', outlined: false },
    { label: 'plants', outlined: true },
    { label: 'crosswords', outlined: false },
    { label: 'self-improvement', outlined: true },
  ];
}
