"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import LanguageSelectorDropdown from "@/components/LanguageSelectorDropdown";
import OrganizationInfo from "@/components/OrganizationInfo";
import ClientTransactionStats from "@/components/ClientTransactionStats";
import { t } from "@/lib/translations";
import { Badge } from "@/components/ui/badge";
import { Search, Users, FileText, Calendar, MapPin } from "lucide-react";
import Image from "next/image";
export default function LandingPage() {
  const { data: session, status } = useSession();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("scholars");

  // Redirects are handled by middleware, no need for client-side redirects here

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <Image
                  src="/images/cda-logo.png"
                  alt="CDA Logo"
                  width={90}
                  height={90}
                  className="object-contain"
                />
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <LanguageSelectorDropdown />
              <Link href="/signin">
                <Button variant="ghost">Sign In</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative mt-16 bg-gradient-to-br from-[#3056D3] via-[#3056D3]/90 to-[#3056D3]/80 text-white">
        <div className="absoulte h-[80px]">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/images/hero-bg.jpg')",
            }}
          ></div>
        </div>
        <div className="absolute inset-0 bg-[#021860]/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-8">
              {t("empoweringCommunities")}
              <span className="block text-yellow-300">
                {t("digitalAccess")}
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-20 max-w-3xl mx-auto leading-relaxed">
              {t("digitalDistrictDescription")}
            </p>
            <div className="flex sr-only flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="text-primary font-semibold"
              >
                {t("exploreServices")}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
              >
                {t("learnMore")}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <ClientTransactionStats />
      </section>

      {/* Congressman Vision Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Image Section */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-blue-800 to-blue-800 rounded-2xl p-8 py-10 shadow-2xl">
                <Image
                  src="/images/cheeno-almario.png"
                  alt="Congressman Cheeno Miguel D. Almario"
                  width={500}
                  height={500}
                  className="rounded-xl shadow-0"
                />
                <div className="absolute bottom-4 left-4 bg-blue-900 text-white px-4 py-2 rounded-lg">
                  <div className="text-lg font-bold">
                    {t("congressmanTitle")}
                  </div>
                  <div className="text-sm">{t("congressmanPosition")}</div>
                  <div className="text-xs bg-yellow-400 text-blue-900 px-2 py-1 rounded mt-1 inline-block">
                    {t("congressmanDistrict")}
                  </div>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="space-y-6">
              <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  <span className="text-yellow-400">
                    {t("empoweringFilipinos")}
                  </span>{" "}
                  <span className="text-gray-900 dark:text-white">
                    {t("visionTitle")}
                  </span>
                </h2>
                <p className="text-gray-700 dark:text-gray-300">
                  {t("futureBright")}
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  {t("visionaryPassionate")}
                </p>
              </div>
              <div className="pt-4">
                <Button className="bg-blue-900 hover:bg-blue-900 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                  {t("learnMore")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Organization Information Section */}
      <OrganizationInfo />

      {/* Department Services Section */}
      <section className="py-20 bg-gradient-to-br from-blue-200 to-indigo-300 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t("governmentDepartmentServices")}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t("exploreServicesOffered")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* DSWD Services Card */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-white dark:bg-gray-800 overflow-hidden flex flex-col h-full">
              <div className="bg-gradient-to-r from-red-600 to-red-600 h-2"></div>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg">
                    <Users className="w-6 h-6 text-red-600 dark:text-red-500" />
                  </div>
                  <Badge className="bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-700">
                    DSWD
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                  {t("dswdServices")}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <ul className="space-y-3 flex-grow">
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    {t("medical")}
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    {t("educational")}
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    {t("burial")}
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    {t("others")}
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white">
                  {t("viewServices")}
                </Button>
              </CardContent>
            </Card>

            {/* DOLE Services Card */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-white dark:bg-gray-800 overflow-hidden flex flex-col h-full">
              <div className="bg-gradient-to-r from-orange-600 to-orange-600 h-2"></div>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                    <FileText className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <Badge className="bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-700">
                    DOLE
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                  {t("doleServices")}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <ul className="space-y-3 flex-grow">
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    {t("tupad")}
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    {t("governmentInternshipProgram")}
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-orange-600 hover:bg-orange-700 text-white">
                  {t("viewServices")}
                </Button>
              </CardContent>
            </Card>

            {/* TESDA Services Card */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-white dark:bg-gray-800 overflow-hidden flex flex-col h-full">
              <div className="bg-gradient-to-r from-blue-700 to-blue-700 h-2"></div>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-700">
                    TESDA
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                  {t("tesdaServices")}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <ul className="space-y-3 flex-grow">
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    {t("stepProgram")}
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    {t("twspProgram")}
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-blue-700 hover:bg-blue-700 text-white">
                  {t("viewServices")}
                </Button>
              </CardContent>
            </Card>

            {/* CHED Services Card */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-white dark:bg-gray-800 overflow-hidden flex flex-col h-full">
              <div className="bg-gradient-to-r from-green-500 to-green-500 h-2"></div>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <MapPin className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <Badge className="bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700">
                    CHED
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                  {t("chedServices")}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <ul className="space-y-3 flex-grow">
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    {t("tulongDunongScholarship")}
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    {t("tepScholarship")}
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    {t("smartScholarship")}
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-green-500 hover:bg-green-500 text-white">
                  {t("viewServices")}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      {/* <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('availableGovernmentServices')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t('discoverGovernmentPrograms')}
            </p>
          </div>

      
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder={t('searchServices')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-3 text-lg focus:ring-[#3056D3] focus:border-[#3056D3]"
              />
            </div>
          </div>

     
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-md dark:bg-gray-800"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-3">
                    <Badge className={`${getCategoryColor(service.category)} border`}>{service.category}</Badge>
                    <Badge variant="outline" className="text-xs dark:border-gray-600">
                      {service.department}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white leading-tight">
                    {service.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="w-4 h-4 mr-2" />
                    {service.date}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">{t('noServicesFound')}</p>
            </div>
          )}
        </div>
      </section> */}
      {/* Legislative Priorities Section */}

      <section className="my-20 pt-16 bg-[#002293] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Statistics Cards as Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div
              className={`rounded-lg p-6 text-center shadow-lg cursor-pointer transition-all duration-300 ${
                activeTab === "scholars"
                  ? "bg-yellow-400 text-[#3056D3] transform scale-105"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
              onClick={() => setActiveTab("scholars")}
            >
              <div className="text-3xl md:text-4xl font-bold mb-2">5,000+</div>
              <div className="font-medium">{t("scholars")}</div>
            </div>
            <div
              className={`rounded-lg p-6 text-center shadow-lg cursor-pointer transition-all duration-300 ${
                activeTab === "projects"
                  ? "bg-yellow-400 text-[#3056D3] transform scale-105"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
              onClick={() => setActiveTab("projects")}
            >
              <div className="text-3xl md:text-4xl font-bold mb-2">100+</div>
              <div className="font-medium">{t("projects")}</div>
            </div>
            <div
              className={`rounded-lg p-6 text-center shadow-lg cursor-pointer transition-all duration-300 ${
                activeTab === "legislations"
                  ? "bg-yellow-400 text-[#3056D3] transform scale-105"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
              onClick={() => setActiveTab("legislations")}
            >
              <div className="text-3xl md:text-4xl font-bold mb-2">50+</div>
              <div className="font-medium">{t("legislations")}</div>
            </div>
            <div
              className={`rounded-lg p-6 text-center shadow-lg cursor-pointer transition-all duration-300 ${
                activeTab === "socialPrograms"
                  ? "bg-yellow-400 text-[#3056D3] transform scale-105"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
              onClick={() => setActiveTab("socialPrograms")}
            >
              <div className="text-3xl md:text-4xl font-bold mb-2">35+</div>
              <div className="font-medium">{t("socialPrograms")}</div>
            </div>
          </div>
          {/* Dynamic Content Based on Active Tab */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
            <div className="pb-8 sm:pb-10 md:pb-12 order-2 lg:order-1">
              {activeTab === "scholars" && (
                <>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-5 md:mb-6">
                    {t("scholarshipPrograms")}
                  </h2>
                  <p className="text-base sm:text-lg mb-6 sm:mb-7 md:mb-8 text-blue-100 leading-relaxed">
                    {t("scholarshipDescription")}
                  </p>
                  <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-7 md:mb-8">
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("academicExcellenceScholarships")}
                      </p>
                    </div>
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("financialNeedBasedAssistance")}
                      </p>
                    </div>
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("vocationalTrainingScholarships")}
                      </p>
                    </div>
                  </div>
                </>
              )}

              {activeTab === "projects" && (
                <>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-5 md:mb-6">
                    {t("infrastructureProjects")}
                  </h2>
                  <p className="text-base sm:text-lg mb-6 sm:mb-7 md:mb-8 text-blue-100 leading-relaxed">
                    {t("infrastructureDescription")}
                  </p>
                  <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-7 md:mb-8">
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("roadConstructionRehabilitation")}
                      </p>
                    </div>
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("schoolBuildingConstruction")}
                      </p>
                    </div>
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("healthcareFacilityImprovements")}
                      </p>
                    </div>
                  </div>
                  <p className="text-base sm:text-lg text-blue-100 leading-relaxed">
                    {t("infrastructureProjectsCompleted")}
                  </p>
                </>
              )}

              {activeTab === "legislations" && (
                <>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-5 md:mb-6">
                    {t("legislativeAchievements")}
                  </h2>
                  <p className="text-base sm:text-lg mb-6 sm:mb-7 md:mb-8 text-blue-100 leading-relaxed">
                    {t("legislativeAchievementsDescription")}
                  </p>
                  <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-7 md:mb-8">
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("educationReformBills")}
                      </p>
                    </div>
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("healthcareAccessLaws")}
                      </p>
                    </div>
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("socialProtectionMeasures")}
                      </p>
                    </div>
                  </div>
                  <p className="text-base sm:text-lg text-blue-100 leading-relaxed">
                    {t("legislativeImpact")}
                  </p>
                </>
              )}

              {activeTab === "socialPrograms" && (
                <>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-5 md:mb-6">
                    {t("socialProgramsTitle")}
                  </h2>
                  <p className="text-base sm:text-lg mb-6 sm:mb-7 md:mb-8 text-blue-100 leading-relaxed">
                    {t("socialProgramsDescription")}
                  </p>
                  <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-7 md:mb-8">
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("communityHealthPrograms")}
                      </p>
                    </div>
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("seniorCitizenBenefits")}
                      </p>
                    </div>
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#3056D3] rounded-full"></div>
                      </div>
                      <p className="text-sm sm:text-base text-blue-100">
                        {t("youthDevelopmentInitiatives")}
                      </p>
                    </div>
                  </div>
                  <p className="text-base sm:text-lg text-blue-100 leading-relaxed">
                    {t("socialProgramsServing")}
                  </p>
                </>
              )}
            </div>

            <div className="hidden lg:block relative order-2 lg:order-2 min-h-[200px] sm:min-h-[300px] md:min-h-[400px] lg:min-h-[500px]">
              <div className="absolute inset-0 flex items-center justify-center lg:items-end lg:justify-end lg:bottom-0 lg:right-5">
                <div className="w-full max-w-[250px] sm:max-w-[300px] md:max-w-[350px] lg:max-w-[400px] xl:max-w-[500px] mx-auto lg:mx-0">
                  <Image
                    src="/images/cheeno-almario.png"
                    alt="Congressman Cheeno Almario"
                    width={500}
                    height={500}
                    className="w-full h-auto rounded-lg object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#002293] dark:bg-[#112b7e] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-2">
                <Image
                  src="/images/cda-logo.png"
                  alt="CDA Logo"
                  width={150}
                  height={150}
                  className="rounded-full"
                />
              </div>
              <p className="text-blue-100 mb-4 max-w-md">
                {t("footerDescription")}
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">{t("quickLinks")}</h4>
              <ul className="space-y-2 text-blue-100">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("aboutUs")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("services")}
                  </a>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    {t("contact")}
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("help")}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">{t("support")}</h4>
              <ul className="space-y-2 text-blue-100">
                <li>
                  <Link
                    href="/faq"
                    className="hover:text-white transition-colors"
                  >
                    {t("faq")}
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("guidelines")}
                  </a>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-white transition-colors"
                  >
                    {t("privacyPolicy")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-white transition-colors"
                  >
                    {t("termsOfService")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-400 mt-8 pt-8 text-center text-blue-100">
            <p>{t("copyright")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
