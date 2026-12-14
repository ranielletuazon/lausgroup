import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Data
import {
    foodGroup,
    motorbikes,
    automotiveBrands,
    trucksBuses,
} from "./assets/data";
import { newsPosts } from "./assets/data/news";
import NewsPostPage from "./pages/NewsPostPage";

// Pages
import Home from "./pages/Home";
import CompanyProfile from "./pages/CompanyProfile";
import MissionVision from "./pages/MissionVision";
import AboutFounder from "./pages/AboutFounder";
import NotFound from "./pages/NotFound";
import ContactUs from "./pages/ContactUs";
import NewsEvents from "./pages/NewsEvents";
import AffiliatePage from "./pages/AffiliatePage";
import FoodGroupPage from "./pages/FoodGroupPage";
import MotorbikePage from "./pages/MotorbikePage";
import About from "./pages/About";
import Automotive from "./pages/Automotive";
import Motorbikes from "./pages/Motorbikes";
import Affiliates from "./pages/Affiliates";
import AutomotivePage from "./pages/AutomotivePage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import RoadsideAssistance from "./pages/RoadsideAssistance";

function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about-us" element={<About />} />
                    <Route path="/automotive" element={<Automotive />} />
                    <Route path="/motorbikes" element={<Motorbikes />} />
                    <Route path="/affiliates" element={<Affiliates />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route
                        path="/lgcece-roadside-assistance"
                        element={<RoadsideAssistance />}
                    />
                    <Route
                        path="/about-us/company-profile"
                        element={<CompanyProfile />}
                    />
                    <Route
                        path="/about-us/mission-vision"
                        element={<MissionVision />}
                    />
                    <Route
                        path="/about-us/about-the-founder"
                        element={<AboutFounder />}
                    />
                    <Route path="/contact-us" element={<ContactUs />} />
                    <Route path="/news-and-events" element={<NewsEvents />} />

                    {/* Food group pages: one route per restaurant in foodgroups.json */}
                    {foodGroup.map((restaurant) => (
                        <Route
                            key={restaurant.href}
                            path={restaurant.href}
                            element={<FoodGroupPage />}
                        />
                    ))}

                    {/* Motorbike pages: one route per dealership in motorbikes.json */}
                    {motorbikes.map((dealership) => (
                        <Route
                            key={dealership.href}
                            path={dealership.href}
                            element={<MotorbikePage />}
                        />
                    ))}

                    {/* Automotive pages: one route per car, truck and bus brand */}
                    {[...automotiveBrands, ...trucksBuses].map((brand) => (
                        <Route
                            key={brand.href}
                            path={brand.href}
                            element={<AutomotivePage />}
                        />
                    ))}

                    {/* Branch pages: one route per branch, e.g. /carworld-malolos */}
                    {[...automotiveBrands, ...trucksBuses]
                        .flatMap((brand) => brand.dealerships ?? [])
                        .map((branch) => (
                            <Route
                                key={branch.href}
                                path={branch.href}
                                element={<AutomotivePage />}
                            />
                        ))}

                    {/* Affiliate pages: /laus-auto-finance, /huper-optik, ... */}

                    {/* News posts: one route per post in news.json */}
                    {newsPosts.map((post) => (
                        <Route
                            key={post.href}
                            path={post.href}
                            element={<NewsPostPage />}
                        />
                    ))}

                    <Route path="/:slug" element={<AffiliatePage />} />

                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
