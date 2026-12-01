import React from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Announcements from '../components/sections/Announcements';
import LatestNews from '../components/sections/LatestNews';
import FeaturedPrograms from '../components/sections/FeaturedPrograms';
import MembersGrid from '../components/sections/MembersGrid';
import Documentation from '../components/sections/Documentation';

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            <About />
            <Announcements />
            <LatestNews />
            <FeaturedPrograms />
            <MembersGrid />
            <Documentation />
        </div>
    );
};

export default Home;
