import React, { useState } from 'react';
import { 
  Menu, X, Image as ImageIcon, Upload, BookOpen, Flame, 
  MapPin, Users, Shield, Award, Heart, Sparkles 
} from 'lucide-react';

interface ImageStore {
  [key: string]: string; // key -> base64 or image url
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [images, setImages] = useState<ImageStore>({
    'savanna': 'https://i.postimg.cc/jqHG952p/ssabana.png',
    'region_1': 'https://i.postimg.cc/6Q4Ph6F1/ulchanghansup.png',
    'region_2': 'https://i.postimg.cc/gjmBdVj5/chowon.png',
    'region_3': 'https://i.postimg.cc/fL9JZdpp/yeoldaeulim.png',
    'region_4': 'https://i.postimg.cc/L640b3rj/dong-gul.png',
    'ren_owner': 'https://i.postimg.cc/PqD6w3wf/len-ju-in.jpg',
    'ren_pet': 'https://i.postimg.cc/FsnGn5yW/len-aewan.jpg',
    'bruna_owner': 'https://i.postimg.cc/xdLRCXwr/beuluna-ju-in.jpg',
    'bruna_pet': 'https://i.postimg.cc/kGYNZKbp/beuluna-aewan.jpg',
    'rio_owner': 'https://i.postimg.cc/m2qNy3RW/lio-ju-in.jpg',
    'rio_pet': 'https://i.postimg.cc/LsktSrPp/lio-aewan.jpg',
    'rex_owner': 'https://i.postimg.cc/NMg1jp8Z/legseu-ju-in.jpg',
    'rex_pet': 'https://i.postimg.cc/VLSXvStW/legseu-aewan.jpg',
    'joy_owner': 'https://i.postimg.cc/L8LfkrNJ/joi-ju-in.jpg',
    'joy_pet': 'https://i.postimg.cc/PqHDS27q/joi-aewan.jpg',
    'arthur_owner': 'https://i.postimg.cc/tTCxj7ym/aseo-ju-in.jpg',
    'arthur_pet': 'https://i.postimg.cc/yx2gcPRQ/aseo-aewan.jpg',
    'jack_owner': 'https://i.postimg.cc/QdGKMfhH/jaeg-ju-in.jpg',
    'jack_pet': 'https://i.postimg.cc/0QQb43dX/jaeg-aewan.jpg',
    'hena_owner': 'https://i.postimg.cc/NGKx9Pq1/hena-ju-in.jpg',
    'hena_pet': 'https://i.postimg.cc/05h0pd9Q/hena-aewan.jpg',
    'kaiser_owner': 'https://i.postimg.cc/zGFwZsKG/kaijeo-ju-in.jpg',
    'kaiser_pet': 'https://i.postimg.cc/s2fYVT4L/kaijeo-aewan.jpg',
    'zjet_owner': 'https://i.postimg.cc/sXv5W18j/jeteu-ju-in.jpg',
    'zjet_pet': 'https://i.postimg.cc/rs4Wh3Mh/jeteu-aewan.jpg',
    'vera_owner': 'https://i.postimg.cc/VLyXSfF8/bela-ju-in.jpg',
    'vera_pet': 'https://i.postimg.cc/SN0cXSGW/bela-aewan.jpg',
  });

  const handleImageUpload = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => ({ ...prev, [key]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#00ffcc] selection:text-black">
      {/* Top Sticky Navigation */}
      <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-[#262626]">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            onClick={() => scrollToSection('top')}
            className="cursor-pointer font-bold text-lg tracking-tight text-white hover:text-[#00ffcc] transition-colors"
          >
            「발정♥ 애완동물 키우기」
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <button onClick={() => scrollToSection('worldview')} className="hover:text-[#00ffcc] transition-colors">
              세계관
            </button>
            <button onClick={() => scrollToSection('craze')} className="hover:text-[#00ffcc] transition-colors">
              애완동물 열풍 주의
            </button>
            <button onClick={() => scrollToSection('regions')} className="hover:text-[#00ffcc] transition-colors">
              지역
            </button>
            <button onClick={() => scrollToSection('characters')} className="hover:text-[#00ffcc] transition-colors">
              캐릭터
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white hover:text-[#00ffcc]"
            aria-label="메뉴 열기"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black border-b border-[#262626] px-4 py-4 space-y-3">
            <button 
              onClick={() => scrollToSection('worldview')}
              className="block w-full text-left py-2 font-medium hover:text-[#00ffcc]"
            >
              세계관
            </button>
            <button 
              onClick={() => scrollToSection('craze')}
              className="block w-full text-left py-2 font-medium hover:text-[#00ffcc]"
            >
              애완동물 열풍 주의
            </button>
            <button 
              onClick={() => scrollToSection('regions')}
              className="block w-full text-left py-2 font-medium hover:text-[#00ffcc]"
            >
              지역
            </button>
            <button 
              onClick={() => scrollToSection('characters')}
              className="block w-full text-left py-2 font-medium hover:text-[#00ffcc]"
            >
              캐릭터
            </button>
          </div>
        )}
      </header>

      {/* Hero / Main Header Section */}
      <section id="top" className="py-20 md:py-32 border-b border-[#262626] text-center px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-block border border-[#00ffcc] text-[#00ffcc] px-4 py-1.5 text-xs font-mono tracking-widest uppercase">
            Official Work Introduction
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            「발정♥ 애완동물 키우기」
          </h1>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 py-16 space-y-32">
        
        {/* ================= PART 01. 세계관 ================= */}
        <section id="worldview" className="space-y-10 scroll-mt-24">
          <div className="border-b border-[#262626] pb-4">
            <span className="text-xs font-mono text-[#00ffcc] tracking-widest uppercase block mb-1">PART 01</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#00ffcc]">세계관</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6 text-gray-300 text-base md:text-lg leading-relaxed">
              <h3 className="text-xl font-bold text-white">세계관 소개</h3>
              <p>광활한 싸바나.</p>
              <p>이곳에서는 온갖 종류의 짐승들이 인간과 유사한 형태의 수인으로 진화했다. 사자, 호랑이, 여우, 늑대, 곰, 토끼, 다람쥐 등 수많은 종족이 각자의 영역에서 살아가고 있다.</p>
              <p>수인들은 단순한 본능을 넘어 감정과 지능, 언어와 사고 능력을 갖추게 되었다. 도구를 사용하고, 무리를 형성하며, 자신들만의 사회와 규칙을 만들어 나간다.</p>
              <p>싸바나는 이제 막 문명화의 단계에 접어들고 있다. 아직 원시적인 생활 방식과 약육강식의 본능이 남아 있지만, 점차 사회적 계급과 권력, 재산의 개념이 형성되기 시작했다.</p>
              <p className="font-bold text-white">그러나 이곳의 세계는 여전히 강자가 지배하고 약자가 살아남기 위해 발버둥 치는 곳이다.</p>
            </div>

            {/* Savanna Image Slot */}
            <div className="space-y-3">
              <div className="relative w-full aspect-[4/3] bg-[#111111] border border-[#262626] flex flex-col items-center justify-center overflow-hidden group">
                {images['savanna'] ? (
                  <img src={images['savanna']} alt="싸바나" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-6 space-y-3">
                    <ImageIcon className="mx-auto text-gray-600" size={40} />
                    <label className="cursor-pointer inline-block bg-black border border-[#00ffcc] text-[#00ffcc] hover:bg-[#00ffcc] hover:text-black px-4 py-2 text-xs font-medium transition-colors">
                      <Upload size={14} className="inline mr-1.5" /> 이미지 업로드
                      <input type="file" accept="image/*" onChange={(e) => handleImageUpload('savanna', e)} className="hidden" />
                    </label>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================= PART 02. 애완동물 열풍 주의⚠️ ================= */}
        <section id="craze" className="space-y-12 scroll-mt-24">
          <div className="border-b border-[#262626] pb-4">
            <span className="text-xs font-mono text-[#00ffcc] tracking-widest uppercase block mb-1">PART 02</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#00ffcc]">애완동물 열풍 주의⚠️</h2>
          </div>

          <div className="space-y-6 text-gray-300 text-base md:text-lg leading-relaxed">
            <h3 className="text-xl font-bold text-white">애완동물 열풍 소개</h3>
            <p>최근 싸바나에서 수인이 수인을 애완동물로 삼는 기괴한 문화가 퍼지고 있다.</p>
            <p>초원의 최강자로 군림하던 한 사자가 약하고 귀여운 수인들을 곁에 두고 애완동물처럼 기르기 시작했다. 이를 자신의 권력과 지위를 과시하는 수단으로 활용한 것이다.</p>
            <p>이러한 모습은 다른 강자들에게도 유행처럼 퍼져 나갔다. 약한 수인을 소유하는 것이 부와 권력, 우월함을 상징하는 새로운 문화로 자리 잡기 시작했다.</p>
            <p>이제 강한 수인들은 마음에 드는 약한 수인을 자신의 애완동물로 삼는다. 특히 작고 귀엽거나 희귀한 외모를 가진 종족들이 선호 대상이 된다.</p>
          </div>

          {/* Duties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {/* 주인님의 의무 */}
            <div className="bg-[#0c0c0c] border border-[#262626] p-6 space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-[#262626] pb-3">
                ♥︎ 주인님의 의무 ♥︎
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>애정을 주기♡ 그러지 않으면 애완동물이 삐진다.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>과한 집착 금지. 애완동물이 스트레스를 받는다.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>애완동물의 발정기를 관리하자♡ 주기적으로 온다.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>기강 잡기♡ 반항할지도 모른다.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>먹이를 챙겨주기. 자동사냥도 OK.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>잘 씻겨주기♡ 위생은 중요하다.</span>
                </li>
              </ul>
            </div>

            {/* 애완동물의 의무 */}
            <div className="bg-[#0c0c0c] border border-[#262626] p-6 space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-[#262626] pb-3">
                ♥︎ 애완동물의 의무 ♥︎
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>주인님 말 잘 듣기♡ 신경을 거스르지 말자.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>멋대로 싸돌아다기기 금지. 주인님이 걱정한다.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>애교 부리기♡ 주인님이 기뻐한다.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>도망치기 금지. 잡히면 위험하다.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>주인님의 발정기땐 잘 처신하자♡</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ffcc] font-bold">•</span>
                  <span>애완동물은 옷을 입지 않는다.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================= PART 03. 지역 ================= */}
        <section id="regions" className="space-y-12 scroll-mt-24">
          <div className="border-b border-[#262626] pb-4">
            <span className="text-xs font-mono text-[#00ffcc] tracking-widest uppercase block mb-1">PART 03</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#00ffcc]">지역</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Region 1 */}
            <div className="bg-[#0c0c0c] border border-[#262626] p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="relative w-full aspect-[5/3] bg-[#141414] border border-[#262626] flex flex-col items-center justify-center overflow-hidden">
                  {images['region_1'] ? (
                    <img src={images['region_1']} alt="울창한 숲" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center p-4 space-y-2">
                      <ImageIcon className="mx-auto text-gray-600" size={32} />
                      <label className="cursor-pointer inline-block bg-black border border-[#00ffcc] text-[#00ffcc] hover:bg-[#00ffcc] hover:text-black px-3 py-1.5 text-xs transition-colors">
                        <Upload size={12} className="inline mr-1" /> 업로드
                        <input type="file" accept="image/*" onChange={(e) => handleImageUpload('region_1', e)} className="hidden" />
                      </label>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white">01. 울창한 숲</h3>
                <p className="text-sm text-[#00ffcc] font-medium">- 서식 종족: 여우, 곰, 다람쥐, 늑대, 토끼, 사슴 등</p>
                <div className="text-gray-300 space-y-2 text-sm leading-relaxed">
                  <p>거대한 고목과 울창한 수풀로 이루어진 숲.</p>
                  <p>무리와 가족 중심의 공동체가 발달.</p>
                  <p>약한 종족들이 나무 위나 은신처에 많이 거주.</p>
                </div>
              </div>
            </div>

            {/* Region 2 */}
            <div className="bg-[#0c0c0c] border border-[#262626] p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="relative w-full aspect-[5/3] bg-[#141414] border border-[#262626] flex flex-col items-center justify-center overflow-hidden">
                  {images['region_2'] ? (
                    <img src={images['region_2']} alt="초원" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center p-4 space-y-2">
                      <ImageIcon className="mx-auto text-gray-600" size={32} />
                      <label className="cursor-pointer inline-block bg-black border border-[#00ffcc] text-[#00ffcc] hover:bg-[#00ffcc] hover:text-black px-3 py-1.5 text-xs transition-colors">
                        <Upload size={12} className="inline mr-1" /> 업로드
                        <input type="file" accept="image/*" onChange={(e) => handleImageUpload('region_2', e)} className="hidden" />
                      </label>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white">02. 초원</h3>
                <p className="text-sm text-[#00ffcc] font-medium">- 서식 종족: 사자, 치타, 들개, 하이에나, 코끼리 등</p>
                <div className="text-gray-300 space-y-2 text-sm leading-relaxed">
                  <p>광활한 황금빛 풀밭, 탁 트인 지형.</p>
                  <p>전투력과 종족의 위상이 사회적 지위를 결정.</p>
                  <p>강한 육식 수인들이 상위 계층을 형성.</p>
                  <p>수인 애완동물 문화를 만들어낸 발생지.</p>
                </div>
              </div>
            </div>

            {/* Region 3 */}
            <div className="bg-[#0c0c0c] border border-[#262626] p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="relative w-full aspect-[5/3] bg-[#141414] border border-[#262626] flex flex-col items-center justify-center overflow-hidden">
                  {images['region_3'] ? (
                    <img src={images['region_3']} alt="열대우림" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center p-4 space-y-2">
                      <ImageIcon className="mx-auto text-gray-600" size={32} />
                      <label className="cursor-pointer inline-block bg-black border border-[#00ffcc] text-[#00ffcc] hover:bg-[#00ffcc] hover:text-black px-3 py-1.5 text-xs transition-colors">
                        <Upload size={12} className="inline mr-1" /> 업로드
                        <input type="file" accept="image/*" onChange={(e) => handleImageUpload('region_3', e)} className="hidden" />
                      </label>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white">03. 열대우림</h3>
                <p className="text-sm text-[#00ffcc] font-medium">- 서식 종족: 원숭이, 흑표범, 호랑이, 뱀, 나무늘보 등</p>
                <div className="text-gray-300 space-y-2 text-sm leading-relaxed">
                  <p>거대한 나무와 빽빽한 수풀.</p>
                  <p>개인의 영역과 자유를 중시하는 개체들이 많음.</p>
                  <p>애완동물 소유 문화에 무관심.</p>
                </div>
              </div>
            </div>

            {/* Region 4 */}
            <div className="bg-[#0c0c0c] border border-[#262626] p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="relative w-full aspect-[5/3] bg-[#141414] border border-[#262626] flex flex-col items-center justify-center overflow-hidden">
                  {images['region_4'] ? (
                    <img src={images['region_4']} alt="동굴" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center p-4 space-y-2">
                      <ImageIcon className="mx-auto text-gray-600" size={32} />
                      <label className="cursor-pointer inline-block bg-black border border-[#00ffcc] text-[#00ffcc] hover:bg-[#00ffcc] hover:text-black px-3 py-1.5 text-xs transition-colors">
                        <Upload size={12} className="inline mr-1" /> 업로드
                        <input type="file" accept="image/*" onChange={(e) => handleImageUpload('region_4', e)} className="hidden" />
                      </label>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white">04. 동굴</h3>
                <p className="text-sm text-[#00ffcc] font-medium">- 서식 종족: 박쥐, 전갈, 거미, 쥐 등</p>
                <div className="text-gray-300 space-y-2 text-sm leading-relaxed">
                  <p>거대한 지하 동굴과 좁은 암석 통로.</p>
                  <p>외부와의 교류가 적고 폐쇄적인 사회.</p>
                  <p>깊은 곳으로 갈수록 위험하고 외부인이 접근하기 어려움.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ================= PART 04. 캐릭터 ================= */}
        <section id="characters" className="space-y-16 scroll-mt-24">
          <div className="border-b border-[#262626] pb-4">
            <span className="text-xs font-mono text-[#00ffcc] tracking-widest uppercase block mb-1">PART 04</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#00ffcc]">캐릭터</h2>
            <p className="text-gray-400 text-sm mt-1">총 11명의 캐릭터 프로필 (지역별 분류)</p>
          </div>

          {/* 1. 울창한 숲 캐릭터 */}
          <div className="space-y-10">
            <h3 className="text-xl font-bold text-[#00ffcc] border-l-4 border-[#00ffcc] pl-3">
              울창한 숲
            </h3>

            <CharacterCard 
              id="ren"
              name="렌"
              gender="수컷"
              species="여우"
              age="23세"
              height="176cm"
              combatPower="중하"
              keywords="영악 / 이기적 / 강약약강"
              deficiency="결핍: 열등감 ( 강자에 대한 동경과 혐오가 뒤섞인 열등감 )"
              description="상대의 비위를 맞추고 상황을 모면하는 데 능숙하다. 약자 앞에서는 한없이 거만하지만 압도적인 강자 앞에서는 세상에서 가장 순종적인 수인이 된다."
              images={images}
              onUpload={handleImageUpload}
            />

            <CharacterCard 
              id="bruna"
              name="브루나"
              gender="암컷"
              species="곰"
              age="25세"
              height="180cm"
              combatPower="최상"
              keywords="순수 / 둔감함 / 괴력"
              deficiency="결핍: 불안형 애착 ( 관계의 안정성과 확신을 얻고 싶음 )"
              description="전 애완동물을 껴안고 자다가 압사시킨 적이 있다. 힘 조절을 못한다는 점만 제외하면 매우 상냥하다. 귀여운 동물을 보면 이성을 잃을 정도로 좋아한다."
              images={images}
              onUpload={handleImageUpload}
            />

            <CharacterCard 
              id="rio"
              name="리오"
              gender="수컷"
              species="다람쥐"
              age="24세"
              height="168cm"
              combatPower="최하"
              keywords="겁 많음 / 잔머리 / 찌질함"
              deficiency="결핍: 무력감 ( 약하고 작다는 이유로 무시당하는 것에 익숙 )"
              description="자신보다 약한 동물을 발견하면 갑자기 허세를 부리지만, 그 동물이 자신을 무서워하지 않으면 당황한다. 귀엽고 연약해서 표적이 되는 것이 일상."
              images={images}
              onUpload={handleImageUpload}
            />
          </div>

          {/* 2. 초원 캐릭터 */}
          <div className="space-y-10 pt-8 border-t border-[#262626]">
            <h3 className="text-xl font-bold text-[#00ffcc] border-l-4 border-[#00ffcc] pl-3">
              초원
            </h3>

            <CharacterCard 
              id="rex"
              name="렉스"
              gender="수컷"
              species="들개"
              age="21세"
              height="178cm"
              combatPower="중상"
              keywords="반항적 / 츤데레 / 정 많음"
              deficiency="결핍: 경계심 ( 타인에게 정을 주면 언젠가 배신당하거나 이용당할 거라 생각 )"
              description="강하진 않지만 깡따구가 좋아서 쉽게 건드릴 수 없다. 남에게 정을 주는 것을 쪽팔려한다."
              images={images}
              onUpload={handleImageUpload}
            />

            <CharacterCard 
              id="joy"
              name="조이"
              gender="암컷"
              species="치타"
              age="21세"
              height="167cm"
              combatPower="중"
              keywords="백치미 / 단순함 / 허세"
              deficiency="결핍: 관심중독 ( 관심이 사라지면 무리해서라도 자신을 드러내려함 )"
              description="빠르긴 한데, 그냥 빠르기만 하다. 지구력이 매우 부족하다. 괜히 나대다가 애완동물이 될 뻔한 적이 많다."
              images={images}
              onUpload={handleImageUpload}
            />

            <CharacterCard 
              id="arthur"
              name="아서"
              gender="수컷"
              species="사자"
              age="28세"
              height="188cm"
              combatPower="최상"
              keywords="거만 / 허영심 / 호전적"
              deficiency="결핍: 소유욕 ( 자신을 거부하거나 통제할 수 없는 상대를 만나면 자존심이 무너짐 )"
              description="마음에 드는 개체를 발견하면 반드시 소유하고 싶어 한다. 거절당하면 자존심이 상해 집착하기 시작한다. 애완동물 열풍을 일으킨 장본인."
              images={images}
              onUpload={handleImageUpload}
            />
          </div>

          {/* 3. 열대우림 캐릭터 */}
          <div className="space-y-10 pt-8 border-t border-[#262626]">
            <h3 className="text-xl font-bold text-[#00ffcc] border-l-4 border-[#00ffcc] pl-3">
              열대우림
            </h3>

            <CharacterCard 
              id="jack"
              name="잭"
              gender="수컷"
              species="원숭이"
              age="23세"
              height="178cm"
              combatPower="중상"
              keywords="좀도둑 / 능청스러움 / 꼴통"
              deficiency="결핍: 권태 ( 평범하고 지루한 일상에서 쉽게 흥미를 잃음 )"
              description="장난치고 남 골탕 먹이는 게 삶의 낙이다. 최근 애완동물 열풍에 호기심이 있다."
              images={images}
              onUpload={handleImageUpload}
            />

            <CharacterCard 
              id="hena"
              name="헤나"
              gender="암컷"
              species="흑표범"
              age="22세"
              height="168cm"
              combatPower="상"
              keywords="자유분방 / 한량 / 자기애 과다"
              deficiency="결핍: 애정결핍 ( 자유로운 척하지만 자신에게 애정을 쏟아주는 상대를 은근히 원함 )"
              description="자신의 무력을 굳게 믿고 떵떵거리며 살고 있다. 누군가 자신에게 집착하면 귀찮아하면서도, 막상 관심이 사라지면 기분이 나빠진다."
              images={images}
              onUpload={handleImageUpload}
            />

            <CharacterCard 
              id="kaiser"
              name="카이저"
              gender="수컷"
              species="호랑이"
              age="27세"
              height="190cm"
              combatPower="최상"
              keywords="사회성 없음 / 무뚝뚝 / 외로움"
              deficiency="결핍: 고독 ( 먼저 다가가는 방법도, 도움을 청하는 방법도 모름 )"
              description="싸바나에서 손꼽히는 강자. 대부분의 수인이 그를 두려워하거나 경계한다. 친구가 없고 고독하다. 사실은 외롭다. 하지만 애완동물을 키우는 취미는 없다."
              images={images}
              onUpload={handleImageUpload}
            />
          </div>

          {/* 4. 동굴 캐릭터 */}
          <div className="space-y-10 pt-8 border-t border-[#262626]">
            <h3 className="text-xl font-bold text-[#00ffcc] border-l-4 border-[#00ffcc] pl-3">
              동굴
            </h3>

            <CharacterCard 
              id="zjet"
              name="제트"
              gender="수컷"
              species="박쥐"
              age="20세"
              height="173cm"
              combatPower="중상"
              keywords="중2병 / 허술 / 음침함"
              deficiency="결핍: 자기혐오 ( 현실의 자신은 초라하고 평범하다고 생각 )"
              description="혼자 있을 때 거울을 보며 멋진 대사를 연습한다. 들키면 매우 쪽팔려한다. 베라를 매우 무서워한다."
              images={images}
              onUpload={handleImageUpload}
            />

            <CharacterCard 
              id="vera"
              name="베라"
              gender="암컷"
              species="전갈"
              age="28세"
              height="172cm"
              combatPower="상 (맹독)"
              keywords="고압적 / 분조장 / 지배욕"
              deficiency="결핍: 불안정한 권력 ( 모든 것을 통제해야만 안심할 수 있음 )"
              description="사소한 말대꾸에도 발끈하며, 자신의 권위에 도전하는 것을 용납하지 못한다. 폐쇄적인 동굴 안에서 왕 행세를 하고 있다."
              images={images}
              onUpload={handleImageUpload}
            />
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-[#262626] py-12 text-center text-gray-500 text-sm mt-20 space-y-2">
        <p className="font-bold text-white">「싸바나: 발정, 애완동물 키우기」</p>
        <p>Copyright © All rights reserved.</p>
      </footer>
    </div>
  );
}

interface CharacterCardProps {
  id: string;
  name: string;
  gender: string;
  species: string;
  age: string;
  height: string;
  combatPower: string;
  keywords: string;
  deficiency: string;
  description: string;
  images: ImageStore;
  onUpload: (key: string, e: React.ChangeEvent<HTMLInputElement>) => void;
}

function CharacterCard({
  id, name, gender, species, age, height, combatPower, keywords, deficiency, description, images, onUpload
}: CharacterCardProps) {
  const ownerKey = `${id}_owner`;
  const petKey = `${id}_pet`;

  return (
    <div className="bg-[#0c0c0c] border border-[#262626] p-6 md:p-8 space-y-8">
      {/* Character Name & Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#262626] pb-6">
        <div>
          <h4 className="text-2xl font-bold text-white">{name}</h4>
          <p className="text-[#00ffcc] text-sm mt-1">종족: {species} | 성별: {gender} | 나이: {age}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="bg-black border border-[#262626] px-3 py-1 text-gray-300">키: {height}</span>
          <span className="bg-black border border-[#262626] px-3 py-1 text-gray-300">전투력: {combatPower}</span>
          <span className="bg-black border border-[#00ffcc] text-[#00ffcc] px-3 py-1 font-bold">{keywords}</span>
        </div>
      </div>

      {/* Deficiency & Description */}
      <div className="space-y-3 text-base leading-relaxed">
        <p className="text-[#00ffcc] font-semibold">{deficiency}</p>
        <p className="text-gray-300">{description}</p>
      </div>

      {/* 2 Image Slots: Owner -> Pet */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
        
        {/* Owner Image */}
        <div className="space-y-2">
          <div className="relative w-full aspect-[9/16] max-w-[280px] mx-auto bg-[#141414] border border-[#262626] flex flex-col items-center justify-center overflow-hidden">
            {images[ownerKey] ? (
              <img src={images[ownerKey]} alt={`${name} 주인`} className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-4 space-y-3">
                <ImageIcon className="mx-auto text-gray-600" size={32} />
                <label className="cursor-pointer inline-block bg-black border border-[#00ffcc] text-[#00ffcc] hover:bg-[#00ffcc] hover:text-black px-3 py-1.5 text-xs transition-colors">
                  <Upload size={12} className="inline mr-1" /> 업로드
                  <input type="file" accept="image/*" onChange={(e) => onUpload(ownerKey, e)} className="hidden" />
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Pet Image */}
        <div className="space-y-2">
          <div className="relative w-full aspect-[9/16] max-w-[280px] mx-auto bg-[#141414] border border-[#262626] flex flex-col items-center justify-center overflow-hidden">
            {images[petKey] ? (
              <img src={images[petKey]} alt={`${name} 애완`} className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-4 space-y-3">
                <ImageIcon className="mx-auto text-gray-600" size={32} />
                <label className="cursor-pointer inline-block bg-black border border-[#00ffcc] text-[#00ffcc] hover:bg-[#00ffcc] hover:text-black px-3 py-1.5 text-xs transition-colors">
                  <Upload size={12} className="inline mr-1" /> 업로드
                  <input type="file" accept="image/*" onChange={(e) => onUpload(petKey, e)} className="hidden" />
                </label>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
