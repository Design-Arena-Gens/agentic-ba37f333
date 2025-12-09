'use client';

import { useState } from 'react';

export default function Home() {
  const [generatedTitle, setGeneratedTitle] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const titleTemplates = [
    "Garib ladki ne Raja ke darbar mein kiya aisa kaam jo dekh kar sab hairan reh gaye | Emotional Story",
    "Sauteli Maa ka sabse bada raaz khul gaya jab beti ne khola purana sandook | Magical Kahaani",
    "Bhediye mein badal gaya gaon ka sabse achha ladka | Purnima ki raat ka rahasya",
    "Raja ne kiya galat faisla lekin ek garib kisan ki beti ne badal di poori kahani | Justice Story",
    "Jameen se nikla 500 saal purana gada hua khazana aur fir shuru hui asli musibat | Adventure Story",
    "Bhikari baba ki dua badal gayi garib beti ki kismat | Vishwas aur Karma ki Sachchi Kahani",
    "Darzi ki beti ka sapna sach hua lekin keemat chukani padi bahut badi | Sacrifice Story",
    "Sheher ki sabse ameer ladki ne gaon mein dhundhi apni asli pehchaan | Identity Story",
    "Dhokebaz sautan ka parda faash hua jab bacche ne bataya sach | Family Drama Story",
    "Raat ke 12 baje kuan mein se aayi ajeeb awaaz ne gaon walon ko dikhayi hakeekat | Horror Mystery",
    "Raja ke darbar mein ek garib mazdoor ne kaha aisa jhooth jo ban gaya itihaas | Clever Story",
    "Maa ki akhri wasiyat padh kar rote rote hans padi beti | Emotional Twist Story",
    "Pahado mein mili ajeeb kitab jisne badal diya teen bhaiyon ka bhavishya | Magical Adventure",
    "Nayi Bahu ne sasural mein pehle din kiya aisa kaam jo 50 saal baad tak yaad aaya | Family Story",
    "Gusse mein Raja ne banaya galat kanoon lekin ek bachchi ne sikhayi sabko seekh | Wisdom Story",
    "Andhi ladki ne dekha vo sach jo aankhon walon ko kabhi dikha hi nahi | Inspirational Story",
    "Saap ne raksha ki gaon ki ladki ki lekin badley mein manga kuch aisa | Snake Story Mystery",
    "Chori hui shadi ka raaz 20 saal baad khula jab beti ne manga apna haq | Revenge Story",
    "Teen behno mein sabse chhoti ne toda wo shraap jo 100 saal se chal raha tha | Curse Breaking Story",
    "Bandar ne sikhayi garib ladke ko aisi chaalaki jo Raja ko bhi jhukna pada | Animal Wisdom Story",
    "Suraj doobne se pehle khatam karni thi shadi varna ho jaata bada anth | Time Race Story",
    "Kuye mein giri ladki ne paayi aisi shakti jo devtaon ke paas bhi nahi | Magical Powers Story",
    "Bazar mein mili ajeeb daai jisne badal diye do parivaaron ke naseebon | Mystical Story",
    "Maut ke darwaaze par khadi Dadi ne bataya aisa raaz jo family tod sakta tha | Deathbed Secret",
    "Raja ki beti ko ho gaya pyaar kisaan se lekin saza mili dono ko hi | Forbidden Love Story"
  ];

  const generateTitle = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const randomTitle = titleTemplates[Math.floor(Math.random() * titleTemplates.length)];
      setGeneratedTitle(randomTitle);
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 mb-4">
            Hinglish Story Title Generator
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Create viral YouTube video titles in Hinglish for your fairy tale channel that appeal to kids, teenagers, and adults
          </p>
        </header>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="space-y-6">
            <div className="text-center">
              <button
                onClick={generateTitle}
                disabled={isGenerating}
                className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 hover:from-orange-600 hover:via-pink-600 hover:to-purple-600 text-white font-bold py-4 px-12 rounded-full text-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isGenerating ? 'Generating...' : 'Generate Title'}
              </button>
            </div>

            {generatedTitle && (
              <div className="mt-8 p-6 bg-gradient-to-r from-orange-100 via-pink-100 to-purple-100 rounded-xl border-2 border-orange-300">
                <h2 className="text-sm font-semibold text-gray-600 mb-3 uppercase tracking-wide">Your Generated Title:</h2>
                <p className="text-xl md:text-2xl font-bold text-gray-800 leading-relaxed">
                  {generatedTitle}
                </p>
                <button
                  onClick={() => navigator.clipboard.writeText(generatedTitle)}
                  className="mt-4 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-2 px-6 rounded-lg border-2 border-gray-300 transition-all duration-200"
                >
                  📋 Copy to Clipboard
                </button>
              </div>
            )}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Title Features:</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2 text-xl">✓</span>
                <span>Written entirely in Hinglish format (Hindi words in English script)</span>
              </li>
              <li className="flex items-start">
                <span className="text-pink-500 mr-2 text-xl">✓</span>
                <span>Culturally relevant to Indian audiences</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-500 mr-2 text-xl">✓</span>
                <span>Creates curiosity and urgency for clicks</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2 text-xl">✓</span>
                <span>Appeals equally to kids, teenagers, and adults</span>
              </li>
              <li className="flex items-start">
                <span className="text-pink-500 mr-2 text-xl">✓</span>
                <span>Incorporates emotional hooks and mystery elements</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-500 mr-2 text-xl">✓</span>
                <span>Uses familiar Indian settings and cultural contexts</span>
              </li>
            </ul>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Why These Titles Work:</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-orange-50 p-5 rounded-lg border border-orange-200">
                <h4 className="font-bold text-orange-700 mb-2">For Kids</h4>
                <p className="text-sm text-gray-600">Magical elements, animal characters, and simple good vs. evil narratives</p>
              </div>
              <div className="bg-pink-50 p-5 rounded-lg border border-pink-200">
                <h4 className="font-bold text-pink-700 mb-2">For Teenagers</h4>
                <p className="text-sm text-gray-600">Mystery, forbidden love, adventure, and identity themes</p>
              </div>
              <div className="bg-purple-50 p-5 rounded-lg border border-purple-200">
                <h4 className="font-bold text-purple-700 mb-2">For Adults</h4>
                <p className="text-sm text-gray-600">Family drama, moral lessons, justice, and emotional depth</p>
              </div>
            </div>
          </div>
        </div>

        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Generate unlimited viral Hinglish story titles for your YouTube channel</p>
        </footer>
      </div>
    </div>
  );
}
