@extends('layouts.app')

@section('title', 'Harbstone — Works')

@section('content')

<section class="bread">
    <div class="container">
        <div class="bread__body anim-bread">
            <a href="{{route('home')}}">Main</a>
            <span>/</span>
            {{ $works_content->title }}
        </div>
    </div>
</section>
<section class="project">
    <div class="container">
        <div class="project__body">
            <h1 class="main-title">{{ $works_content->title }}</h1>
            <div class="project-filter anim-fade">
                <div class="project-filter-main">
                    @foreach($categories as $category)
                        <button class="filter-main" data-main="{{ $category->name }}">
                            {{ $category->name }}
                        </button>
                    @endforeach
                </div>

                <div class="project-filter-soft">
                    <div class="item all-items" style="display: flex;">
                        <button class="all-current">
                            All Works
                        </button>
                    </div>
                    @foreach($categories as $category)
                        <div class="item">
                            @foreach($category->subcategories as $sub)
                                <button class="filter-sub" data-sub="{{ is_array($sub) ? $sub['title'] : $sub }}">
                                    {{ is_array($sub) ? $sub['title'] : $sub }}
                                </button>
                            @endforeach
                        </div>
                    @endforeach
                </div>
            </div>
            <div class="project-wrap anim-works" id="works-container">
                @include('app.components.works-list', ['works' => $works])
            </div>
        </div>
    </div>
</section>
<script>
    document.addEventListener('DOMContentLoaded', function() {
        if (window.location.pathname === '/works') {
            const urlParams = new URLSearchParams(window.location.search);
            if (!urlParams.get('main_category') && !urlParams.get('sub_category')) {
                sessionStorage.removeItem('worksFilterState');
            }
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
        let mainCategory = null;
        let subCategory = null;
        const container = document.getElementById('works-container');
        const isWorksPage = window.location.pathname === '/works';

        let isInitialLoad = true;
        let currentItems = new Set();

        function checkUrlParams() {
            const urlParams = new URLSearchParams(window.location.search);
            const urlMain = urlParams.get('main_category');
            const urlSub = urlParams.get('sub_category');

            if (urlMain) {
                mainCategory = urlMain;
                subCategory = urlSub;

                const cleanUrl = window.location.pathname;
                window.history.replaceState({}, '', cleanUrl);

                saveStateToStorage();
                return true;
            }
            return false;
        }

        function loadStateFromStorage() {
            if (!checkUrlParams()) {
                const savedState = sessionStorage.getItem('worksFilterState');
                if (savedState) {
                    const state = JSON.parse(savedState);
                    mainCategory = state.mainCategory;
                    subCategory = state.subCategory;
                }
            }
        }

        function saveStateToStorage() {
            const state = {
                mainCategory: mainCategory,
                subCategory: subCategory
            };
            sessionStorage.setItem('worksFilterState', JSON.stringify(state));
        }

        // Функция для управления отображением кнопки "All Works"
        function toggleAllWorksButton() {
            const allItems = document.querySelector('.all-items');

            // Если есть активная категория - скрываем "All Works"
            if (mainCategory) {
                if (allItems) {
                    allItems.style.display = 'none';
                }
            } else {
                // Если нет активных категорий - показываем "All Works"
                if (allItems) {
                    allItems.style.display = 'flex';
                }
            }
        }

        function initVideosForItem(item) {
            item.classList.remove('anim-work');
            const video = item.querySelector('video');
            const firstImage = item.querySelector('.preview-image');
            const secondImage = item.querySelector('.preview-image-after');

            const hasVideo = video !== null;
            const hasSecondImage = secondImage !== null;

            if (hasVideo) {
                const source = video.querySelector('source');
                const src = source?.dataset.src || source?.src;
                if (src) {
                    video.src = src;
                    video.load();
                    video.muted = true;
                    video.playsInline = true;
                    video.loop = true;
                }

                video.style.opacity = '0';
                if (firstImage) firstImage.style.opacity = '1';
                if (secondImage) secondImage.style.opacity = '0';

                const playVideo = () => {
                    video.play().then(() => {
                        video.style.opacity = '1';
                        if (firstImage) firstImage.style.opacity = '0';
                        if (secondImage) secondImage.style.opacity = '0';
                    }).catch(() => {});
                };

                const pauseVideo = () => {
                    video.pause();
                    video.currentTime = 0;
                    video.style.opacity = '0';
                    if (firstImage) firstImage.style.opacity = '1';
                    if (secondImage) secondImage.style.opacity = '0';
                };

                item.addEventListener('mouseenter', playVideo);
                item.addEventListener('mouseleave', pauseVideo);
            }
            else if (hasSecondImage) {
                if (firstImage) firstImage.style.opacity = '1';
                if (secondImage) secondImage.style.opacity = '0';

                const showSecondImage = () => {
                    if (firstImage) firstImage.style.opacity = '0';
                    if (secondImage) secondImage.style.opacity = '1';
                };

                const showFirstImage = () => {
                    if (firstImage) firstImage.style.opacity = '1';
                    if (secondImage) secondImage.style.opacity = '0';
                };

                item.addEventListener('mouseenter', showSecondImage);
                item.addEventListener('mouseleave', showFirstImage);
            }
        }

        function getItemId(item) {
            const content = item.innerHTML + (item.dataset.id || '');
            let hash = 0;
            for (let i = 0; i < content.length; i++) {
                const char = content.charCodeAt(i);
                hash = ((hash << 5) - hash) + char;
                hash = hash & hash;
            }
            return 'item_' + Math.abs(hash);
        }

        function updateWorks() {
            const params = new URLSearchParams();
            if (mainCategory) params.append('main_category', mainCategory);
            if (subCategory) params.append('sub_category', subCategory);

            saveStateToStorage();

            // Обновляем отображение кнопки "All Works"
            toggleAllWorksButton();

            fetch(`/works?${params.toString()}`, {
                headers: {
                    'X-Requested-With': 'XMLHttpRequest'
                }
            })
                .then(res => res.text())
                .then(html => {
                    if (container) {
                        const previousItems = new Set(currentItems);
                        currentItems.clear();

                        container.innerHTML = html;

                        const items = container.querySelectorAll('.work, .project-wrap .item, .services-frame-item, .our-services-item');
                        const newItems = [];

                        items.forEach((item) => {
                            const itemId = getItemId(item);
                            currentItems.add(itemId);

                            if (!previousItems.has(itemId)) {
                                newItems.push(item);
                            }
                        });

                        if (!isInitialLoad && newItems.length > 0) {
                            newItems.forEach((item) => {
                                item.style.opacity = '0';
                                item.style.transform = 'translate(0%, 10%)';
                                item.style.scale = '0.9';
                                item.style.transition = 'all 0.5s ease';
                                item.style.transformOrigin = 'center center';
                            });

                            void container.offsetHeight;

                            newItems.forEach((item) => {
                                item.style.opacity = '1';
                                item.style.transform = 'translate(0%, 0%)';
                                item.style.scale = '1';
                            });
                        }

                        items.forEach(initVideosForItem);
                        isInitialLoad = false;
                    }
                });
        }

        function updateActiveButtons() {
            const mainButtons = document.querySelectorAll('.project-filter-main button');
            const subGroups = document.querySelectorAll('.project-filter-soft .item:not(.all-items)');
            const allItems = document.querySelector('.all-items');

            if (mainButtons.length === 0) return;

            // Сбрасываем все активные состояния
            mainButtons.forEach(btn => btn.classList.remove('current'));
            subGroups.forEach(group => {
                group.classList.remove('current');
                group.querySelectorAll('button').forEach(btn => btn.classList.remove('current'));
            });

            // Управляем состоянием "All Works"
            if (allItems) {
                if (!mainCategory) {
                    allItems.querySelector('button').classList.add('current');
                } else {
                    allItems.querySelector('button').classList.remove('current');
                }
            }

            // Активируем выбранную основную категорию и её подкатегории
            if (mainCategory) {
                mainButtons.forEach((btn, index) => {
                    if (btn.dataset.main === mainCategory) {
                        btn.classList.add('current');

                        // Активируем соответствующую группу подкатегорий
                        if (subGroups[index]) {
                            subGroups[index].classList.add('current');

                            // Активируем выбранную подкатегорию если есть
                            if (subCategory) {
                                const subButtons = subGroups[index].querySelectorAll('button');
                                subButtons.forEach(subBtn => {
                                    if (subBtn.dataset.sub === subCategory) {
                                        subBtn.classList.add('current');
                                    }
                                });
                            }
                        }
                    }
                });
            }
        }

        function initFilters() {
            loadStateFromStorage();

            // Инициализируем отображение кнопки "All Works" при загрузке
            toggleAllWorksButton();
            updateActiveButtons();

            if (container) {
                const initialItems = container.querySelectorAll('.work, .project-wrap .item, .services-frame-item, .our-services-item');
                initialItems.forEach(item => {
                    currentItems.add(getItemId(item));
                });

                updateWorks();
            }

            const mainButtons = document.querySelectorAll('.project-filter-main button');
            const subGroups = document.querySelectorAll('.project-filter-soft .item:not(.all-items)');
            const allItems = document.querySelector('.all-items');

            // Обработчик для кнопки "All Works"
            if (allItems) {
                allItems.querySelector('button').addEventListener('click', () => {
                    mainCategory = null;
                    subCategory = null;
                    updateActiveButtons();
                    if (container) updateWorks();
                });
            }

            if (mainButtons.length > 0) {
                mainButtons.forEach((btn, index) => {
                    btn.addEventListener('click', () => {
                        mainCategory = btn.dataset.main;
                        subCategory = null;

                        updateActiveButtons();
                        if (container) updateWorks();
                    });
                });

                subGroups.forEach(group => {
                    const buttons = group.querySelectorAll('button');
                    buttons.forEach(btn => {
                        btn.addEventListener('click', () => {
                            subCategory = btn.dataset.sub;
                            updateActiveButtons();
                            if (container) updateWorks();
                        });
                    });
                });
            }
        }

        function initResetButton() {
            const resetBtn = document.querySelector('.reset-filters');
            if (resetBtn) {
                resetBtn.addEventListener('click', () => {
                    mainCategory = null;
                    subCategory = null;
                    sessionStorage.removeItem('worksFilterState');
                    updateActiveButtons();
                    if (container) updateWorks();
                });
            }
        }

        function initFooterLinks() {
            document.querySelectorAll('a[href*="/works"]').forEach(link => {
                link.addEventListener('click', (e) => {
                    const url = new URL(link.href);
                    const main = url.searchParams.get('main_category');
                    const sub = url.searchParams.get('sub_category');

                    if (main) {
                        if (isWorksPage) {
                            e.preventDefault();
                            mainCategory = main;
                            subCategory = sub;
                            saveStateToStorage();
                            updateActiveButtons();
                            if (container) updateWorks();
                        } else {
                            e.preventDefault();
                            const state = {
                                mainCategory: main,
                                subCategory: sub
                            };
                            sessionStorage.setItem('worksFilterState', JSON.stringify(state));
                            window.location.href = '/works';
                        }
                    }
                });
            });
        }

        document.querySelectorAll('.work, .project-wrap .item, .services-frame-item, .our-services-item')
            .forEach(initVideosForItem);

        initFilters();
        initResetButton();
        initFooterLinks();
    });
</script>

@endsection