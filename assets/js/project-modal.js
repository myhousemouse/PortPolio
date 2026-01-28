// 프로젝트 상세 정보
const projectData = {
    project1: {
        title: "포인커리어 (PointCareer)",
        period: "2025년 5월 ~ 6월",
        team: "팀 프로젝트 (기획 2명, 디자인 1명, 프론트엔드 1명, 백엔드 3명)",
        summary: "포인커리어는 경기대학교 재학생을 위한 비교과 포인트 및 취업 정보를 통합적으로 관리하는 모바일 앱 서비스입니다. 졸업 요건인 비교과 포인트 활동과 취업 준비를 동시에 효율적으로 수행할 수 있도록, 개인의 남은 포인트, 진로 목표, 시간 자원에 맞는 활동 추천과 학교 추천 채용 공고 제공을 핵심 기능으로 제공합니다.",
        tech: "Java 17, Spring Boot, MySQL, AWS, Flutter, Figma",
        features: [
            "맞춤형 포인트 활동 추천 - 목표·현재 상황·관심 분야 기반",
            "포인트 활동 탐색 및 신청 - 카테고리/필터/정렬/검색 지원",
            "교내 추천 채용 정보 제공"
        ],
        role: [
            "DB 설계 및 ERD 작성",
            "채용 공고 조회·검색·필터링 API 구현",
            "마이페이지 기능 - 프로필 조회·수정, 찜한 활동 관리",
            "Docker 기반 배포 및 AWS 환경 구성"
        ],
        achievement: [
            "핵심 기능 100% 구현",
            "Docker 기반 CI/CD 파이프라인 구축",
            "Swagger 기반 API 30+ 엔드포인트 문서화",
            "사용자 맞춤 추천 로직 설계로 UX 강화"
        ],
        learned: [
            "API 설계 원칙과 데이터 무결성 유지 방식 학습",
            "Docker·AWS 기반 배포 및 서버 운영 경험",
            "JPA 성능 이슈(N+1) 해결 과정 학습",
            "문서 기반 협업 및 PR 리뷰 경험"
        ],
        rating: "⭐️⭐️⭐️⭐️",
        links: {
            github: "https://github.com/PointCareer",
            demo: "https://68593995ed2d0e859085887d--moonlit-frangollo-d41611.netlify.app/"
        }
    },
    project2: {
        title: "텃밭 닥터 (Garden Doctor)",
        period: "2025년 7월 ~ 8월",
        team: "5인 팀 프로젝트 (기획 1명, 프론트엔드 1명, 백엔드 2명, AI 엔지니어 1명)",
        tech: "Java 17, Spring Boot, MySQL, Redis, AWS, Docker, Flutter, Python, PyTorch, FAISS, Hugging Face, LangGraph, FastAPI, SQLite, Figma",
        summary: "텃밭닥터는 도시농업 초보자와 농업 관심층을 위한 AI 기반 스마트 농업 지원 모바일 앱 서비스입니다. 증가하는 도시농업 수요와 실제 참여 간의 격차를 해소하기 위해, AI 기반 24시간 작물 진단 및 상담 서비스와 체계적인 작물 재배 가이드 및 성장 일지 관리를 핵심 기능으로 제공합니다. 사용자는 앱을 통해 전문 지식 부족으로 인한 진입장벽을 낮추고, 파종부터 수확까지 전 과정을 체계적으로 관리하여 성공적인 도시농업 경험을 할 수 있습니다.",
        features: [
            "AI 병해충 진단 - 작물 사진 업로드를 통한 실시간 병해충 진단, 12개 주요 작물의 질병 및 해충 분석 지원",
            "AI 농업 상담 챗봇 - 24시간 실시간 농업 전문 상담 서비스, 농촌진흥청 공식 데이터 및 농사로 API 연동",
            "위치 기반 농장 정보 - GPS 기반 주변 20km 반경 농장 검색 기능, 농장별 분양 가능 여부 및 시설 정보 제공",
            "작물 성장 관리 - 작물별 성장 일지 작성 및 관리, 성장 단계별 자동 알림 및 관리 가이드 제공"
        ],
        role: [
            "AI 챗봇 시스템 개발 - FastAPI를 활용한 AI 챗봇 백엔드 서버 구축, reAct 에이전트를 활용해 웹서치/벡터DB/GPT-3.5 통합",
            "농촌진흥청 API 연동 및 전문 DB 벡터화 작업, 자연어 처리 모델 통합 및 응답 생성 로직 구현",
            "프로젝트 기획 및 문서화 - 요구사항 정의서 및 기능 명세서 작성, ERD 설계 및 데이터베이스 구조 설계",
            "시스템 아키텍처 설계 - 전체 시스템 구성도 설계 및 작성, 데이터 플로우 설계 및 사용자 플로우차트 작성",
            "PM - 프로젝트 일정 관리 및 마일스톤 설정, 주 3회 정기 대면 회의를 통한 팀 커뮤니케이션 관리"
        ],
        achievement: [
            "모든 MVP 기능 구현 100% 완료",
            "FastAPI 및 AI 모델 통합을 통한 실시간 챗봇 서비스 구축",
            "챗봇 기능이 초기 기획보다 더욱 발전된 형태로 구현",
            "주 3회 정기 대면 회의를 통한 효율적 소통으로 마감 압박 없이 프로젝트 완료"
        ],
        learned: [
            "FastAPI와 AI 모델 통합에 대한 실무 역량 습득",
            "AI 서비스 개발의 전체 프로세스 경험 (기획-개발-배포)",
            "시스템 아키텍처 설계를 통한 전체 시스템 구조 설계 경험 향상",
            "reAct 에이전트 및 벡터 데이터베이스(FAISS) 활용 경험",
            "PM 역할 수행을 통한 프로젝트 관리 및 팀 협업 능력 향상"
        ],
        rating: "⭐️⭐️⭐️⭐️",
        links: {
            github: "https://github.com/KSEB-AI-3",
            demo: ""
        }
    },
    project3: {
        title: "꿈마중 버스 (Dream Bus)",
        period: "2025년 8월 9일 ~ 9월 7일",
        team: "백엔드 개발 담당",
        summary: "비수도권 청소년의 정보소외 문제를 해결하기 위한 수요 기반 이동식 도서관 플랫폼입니다. 청소년들이 [신청 → 배차 → 운행 → 대출] 전 과정을 하나의 앱에서 편리하게 이용할 수 있도록 설계되었습니다. 지역별 수요를 실시간으로 집계하고, 최적의 운행 코스를 자동으로 산출하여 도서관 접근성이 낮은 지역에 이동식 도서관 서비스를 제공합니다.",
        tech: "Spring Boot, MySQL, AWS, Flutter, Kakao Map API",
        features: [
            "도서관 버스 신청 - 권역·연령·희망 분야 입력을 통한 신청 시스템",
            "지역별 신청 현황 실시간 집계 및 운행 확정 기준 달성 여부 자동 판단",
            "운행 일정·방문 코스 안내 및 실시간 위치 추적 (Kakao Map API)",
            "정류장 매핑 및 코스 배정 - 최근접 정류장 기반 자동 매칭",
            "도서 대출/반납 및 추천 서비스 (확장 기능)"
        ],
        role: [
            "수요 기반 배차 로직 설계 - 신청 데이터를 지역·일자 단위로 집계해 수용 가능 여부·남은 인원·배차 가능 상태 산출",
            "도메인 모델링 & API 명세 주도 - Users, Regions, Applications 등 핵심 ERD 설계 및 API 문서 정리",
            "운행 코스 산출 알고리즘 개발 - 좌표 기반 거리 계산으로 최근접 정류장 매핑, 균형 클러스터링으로 정류장 수요 분배",
            "지도/운행 연동 API 개발 - Kakao Map API로 경로·정류장·버스 위치 렌더링 및 실시간 ETA 계산 로직 구현"
        ],
        achievement: [
            "사회적 가치(지역 정보 격차 해소)를 기술로 실현",
            "도메인 모델링·명세 기반 협업으로 짧은 기간에도 빠른 개발 속도 확보",
            "10개 핵심 테이블로 구성된 체계적인 데이터베이스 설계 완료",
            "실시간 위치 추적 및 자동 코스 배정 시스템 구현"
        ],
        learned: [
            "지도/지오 연산·클러스터링 로직 등 새로운 기술 경험",
            "우선순위 설정, 스코프 관리 등 단기간 MVP 개발 역량 강화",
            "복잡한 도메인 로직을 API로 명확히 설계하는 능력 향상",
            "수요 예측·경로 최적화 등 AI 적용 가능성 확인"
        ],
        rating: "⭐️⭐️⭐️⭐️",
        links: {
            github: "https://github.com/9oormthon-univ/2025_SEASONTHON_TEAM_26_BE",
            demo: ""
        }
    },
    project4: {
        title: "빙고 (氷GO)",
        period: "2025년 10월 ~ 11월",
        team: "4인 팀 프로젝트 Complex (오주영, 김시은, 김하린, 남은지)",
        summary: "시민 제보와 공공 데이터를 AI로 통합 분석하여 빙판 위험 구간을 예측하고 실시간 제설 현황을 제공하는 안전 지도 서비스입니다. '얼음(빙) 위를 안전하게 가다(GO)'라는 의미를 담아, 겨울철 도로 결빙 사고(최근 5년간 4,609건, 치사율 일반 사고 대비 50% 높음)를 예방하기 위해 기획되었습니다. 시민의 70%가 현재 제공되는 결빙·제설 정보가 부족하다고 느끼는 문제를 해결하고자, 기상청 실시간 데이터와 시민 제보를 통합한 위험도 산출 시스템을 구축했습니다.",
        tech: "Flextudio (로우코드 툴), Spring Boot, PostgreSQL, Google Sheets, 네이버 지도 API, OpenAI API, 기상청 날씨 API",
        features: [
            "실시간 빙판 위험 TOP LIST - 기상 데이터와 도로 정보를 가중합산하여 위험도 산출, 5단계 등급 구분",
            "위치 기반 시민 제보 - 현재 위치 기반 빙판 정도(조심, 위험, 심각) 사진과 함께 즉시 제보, 실시간 게시판 공유",
            "RAG 기반 AI 챗봇 'Snow' - 과거 제설 이력, 사고 데이터 학습 AI, 차량 탈출 방법 등 겨울철 안전 지식 대화형 제공",
            "실시간 기상 정보 수집 - 기상청 API 5분 주기 수집 및 결빙 위험도 자동 산출"
        ],
        role: [
            "로우코드 기반 독립적 데이터 파이프라인 구축 - 네이버 지도 API 연동, GPS 역지오코딩 로직 구현",
            "Google Sheets API를 대안 저장소로 도입 - 로우코드 커넥터 활용한 실시간 데이터 적재 환경 구축",
            "사용자 중심 데이터 조회 로직 구현 - 최신순/위험도순 다중 정렬 알고리즘 개발",
            "팀 내 툴 학습 가이드 리더 - 플렉스튜디오 공식 디스코드 활용하여 학습 내용 매뉴얼화 및 팀원 교육",
            "기획 고도화 - 설문조사 분석을 통한 핵심 인사이트 도출 및 서비스 가치 연결"
        ],
        achievement: [
            "지도 중심 UX를 '실시간 위험도 TOP 10 리스트'로 전환하여 기술적 병목 해결",
            "복잡한 백엔드 연동 대신 Google Sheets API로 안정적인 데이터 적재 환경 완성",
            "프롬프트 엔지니어링 강화를 통한 실용적인 대화형 AI 챗봇 'Snow' 구현",
            "로우코드 툴의 내장 기능을 최대한 활용한 빠른 가치 창출 경험"
        ],
        learned: [
            "로우코드 툴의 목적에 맞는 설계가 개발 생산성을 결정한다는 깨달음",
            "복잡한 아키텍처보다 서비스 가용성(Availability)을 우선시하는 의사결정 경험",
            "페르소나 설정의 중요성 - 사용자 정의가 명확할 때 기획 추진력이 높아짐을 실감",
            "최신 기술의 퍼실리테이터 역할이 팀 프로젝트 성패에 미치는 영향 체감"
        ],
        rating: "⭐️⭐️⭐️⭐️",
        links: {
            github: "https://github.com/ComFlex2025",
            demo: "https://comflex.app.flextudio.com/"
        }
    }
};

// 모달 열기
function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const modalContent = document.getElementById('modalContent');
    const project = projectData[projectId];
    
    if (!project) return;
    
    let html = `
        <div class="modal-header">
            <h2 style="color: #1a1a1a; margin: 0; font-size: 32px; font-weight: 700;">${project.title}</h2>
            <div class="project-meta" style="display: flex; gap: 20px; margin-top: 15px; flex-wrap: wrap;">
                <span style="color: #666; font-size: 14px;"><i class="ti-calendar" style="margin-right: 5px;"></i>${project.period}</span>
                <span style="color: #666; font-size: 14px;"><i class="ti-user" style="margin-right: 5px;"></i>${project.team}</span>
            </div>
        </div>
        
        <div class="section-card">
            <div class="section-header">
                <span class="section-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">💡</span>
                <h3>프로젝트 소개</h3>
            </div>
            <p class="section-content">${project.summary}</p>
        </div>
        
        <div class="section-card">
            <div class="section-header">
                <span class="section-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">🛠️</span>
                <h3>기술 스택</h3>
            </div>
            <div class="tech-stack">
                ${project.tech.split(',').map(t => `<span class="tech-badge">${t.trim()}</span>`).join('')}
            </div>
        </div>
        
        <div class="section-card">
            <div class="section-header">
                <span class="section-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">🎯</span>
                <h3>핵심 기능</h3>
            </div>
            <ul class="feature-list">
                ${project.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
        </div>
        
        <div class="section-card">
            <div class="section-header">
                <span class="section-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">👨‍💻</span>
                <h3>담당 역할</h3>
            </div>
            <ul class="feature-list">
                ${project.role.map(r => `<li>${r}</li>`).join('')}
            </ul>
        </div>
        
        <div class="section-card">
            <div class="section-header">
                <span class="section-icon" style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);">🏆</span>
                <h3>성과</h3>
            </div>
            <ul class="feature-list">
                ${project.achievement.map(a => `<li>${a}</li>`).join('')}
            </ul>
        </div>
        
        <div class="section-card">
            <div class="section-header">
                <span class="section-icon" style="background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);">📚</span>
                <h3>배운 점</h3>
            </div>
            <ul class="feature-list">
                ${project.learned.map(l => `<li>${l}</li>`).join('')}
            </ul>
        </div>
        
        <div class="section-card">
            <div class="section-header">
                <span class="section-icon" style="background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);">⭐</span>
                <h3>평가</h3>
            </div>
            <div style="text-align: center; padding: 20px; font-size: 36px;">
                ${project.rating}
            </div>
        </div>
    `;
    
    if (project.links.github || project.links.demo) {
        html += `
            <div class="links-section">
                <h3 style="color: #333; font-size: 20px; margin-bottom: 20px; text-align: center;">🔗 프로젝트 링크</h3>
                <div class="link-buttons">
        `;
        
        if (project.links.github) {
            html += `<a href="${project.links.github}" target="_blank" class="link-btn github-btn"><i class="fab fa-github"></i> GitHub</a>`;
        }
        
        if (project.links.demo) {
            html += `<a href="${project.links.demo}" target="_blank" class="link-btn demo-btn"><i class="ti-world"></i> Live Demo</a>`;
        }
        
        html += `
                </div>
            </div>
        `;
    }
    
    modalContent.innerHTML = html;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// 모달 닫기
function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// 모달 외부 클릭 시 닫기
window.onclick = function(event) {
    const modal = document.getElementById('projectModal');
    if (event.target === modal) {
        closeProjectModal();
    }
}
