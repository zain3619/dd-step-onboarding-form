'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { t } from '@/lib/translations';

const OrganizationInfo = () => {

  const handleRegisterClick = () => {
    // TODO: Implement registration functionality
    console.log('Register button clicked');
  };

  return (
    <section className="py-16 bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="container mx-auto sm:px-8 px-3 max-w-7xl">
        {/* Organization Section */}
        <div className="mb-16">
          <Card className=" border-0 bg-white/90 backdrop-blur-sm">
            <CardContent className="p-3 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
                {t('organizationTitle')}
              </h2>
              
              <p className="text-lg text-gray-700 mb-8 text-center leading-relaxed">
                {t('organizationDescription')}
              </p>
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  {t('keyInitiatives')}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-gray-500! ">
                    <p className="text-gray-700 leading-relaxed">
                      {t('publicEducation')}
                    </p>
                  </div>
                  
                  <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500!">
                    <p className="text-gray-700 leading-relaxed">
                      {t('legislativeAction')}
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-500!">
                    <p className="text-gray-700 leading-relaxed">
                      {t('communityDevelopment')}
                    </p>
                  </div>
                  
                  <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500!">
                    <p className="text-gray-700 leading-relaxed">
                      {t('digitalAssistance')}
                    </p>
                  </div>
                </div>
              </div>
              
              <p className="text-lg text-gray-700 text-center leading-relaxed">
                {t('organizationGoal')}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Registration Section */}
        <div>
          <Card className="shadow-xl border-0 bg-[#032287] dark:bg-[#0e206e] text-white">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {t('registerTitle')}
              </h2>
              
              <p className="text-xl mb-4 opacity-90">
                {t('registerDescription')}
              </p>
              
              <p className="text-lg mb-8 opacity-80">
                {t('registerSubtext')}
              </p>
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-6">
                  {t('howToRegister')}
                </h3>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                  <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                    <div className="text-2xl font-bold mb-2 text-yellow-300">1</div>
                    <p className="text-sm opacity-90">
                      {t('step1')}
                    </p>
                  </div>
                  
                  <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                    <div className="text-2xl font-bold mb-2 text-yellow-300">2</div>
                    <p className="text-sm opacity-90">
                      {t('step2')}
                    </p>
                  </div>
                  
                  <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                    <div className="text-2xl font-bold mb-2 text-yellow-300">3</div>
                    <p className="text-sm opacity-90">
                      {t('step3')}
                    </p>
                  </div>
                  
                  <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                    <div className="text-2xl font-bold mb-2 text-yellow-300">4</div>
                    <p className="text-sm opacity-90">
                      {t('step4')}
                    </p>
                  </div>
                </div>
              </div>
              
             <Link href="/signup"> <Button 
                onClick={handleRegisterClick}
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {t('registerNow')}
              </Button></Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default OrganizationInfo;