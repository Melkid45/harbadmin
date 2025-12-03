<header class="header back">
  <div class="container">
    <div class="header__body">
      <a href="{{route('home')}}" class="header-logo">
          <img src="{{asset('logo.svg')}}" alt="">
      </a>
      <button class="header-menu-open">
        <span></span>
        <span></span>
      </button>
    </div>
  </div>
</header>
<div class="header__menu">
  <div class="header__menu-body">
    <div class="main-navigation">
      <nav>
        <ul>
          <li>
            <a href="{{route('works')}}"> Works </a>
          </li>
          <li class="accordion">
            <div class="offset">
              <span>
                Services
                <svg
                  class="mob"
                  width="20"
                  height="12"
                  viewBox="0 0 20 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M1 1L10 10L19 1"
                    stroke="#242323"
                    stroke-width="2" />
                </svg>
              </span>
            </div>
            <nav class="accordion-wrap">
              <ul>
                @foreach($categories as $cat)
                <li>
                  <a href="{{ route('works', ['main_category' => $cat->name]) }}">
                    {{ $cat->name }}
                    <svg
                      width="14"
                      height="15"
                      viewBox="0 0 14 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <g opacity="0.6">
                        <path
                          d="M0.999999 14L12.2941 1.76471"
                          stroke="#242323"
                          stroke-width="2"
                          stroke-linejoin="round" />
                        <path
                          d="M1 1.76471L12.2941 1.76471L12.2941 14"
                          stroke="#242323"
                          stroke-width="2" />
                      </g>
                    </svg>
                  </a>
                </li>
                @endforeach
              </ul>
            </nav>
          </li>
          <li>
            <a href="{{route('about')}}"> About Us </a>
          </li>
          <li>
            <a href="{{route('contact')}}"> Contacts </a>
          </li>
        </ul>
      </nav>
      <div class="soft-navigation">
        @foreach($categories as $cat)
        <div class="item">
          <span>{{ $cat->name }}</span>
          <nav>
            <ul>
              @foreach($cat->subcategories as $sub)
              <li>
                <a href="{{ route('works', ['main_category' => $cat->name, 'sub_category' => $sub['title']]) }}">
                  {{ $sub['title'] }}
                </a>
              </li>
              @endforeach
            </ul>
          </nav>
        </div>
        @endforeach
      </div>
      <button class="start-project desk">
        <svg
          width="19"
          height="19"
          viewBox="0 0 19 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <path
            d="M1.5 18L17.5 1.05884"
            stroke="#FEFEFE"
            stroke-width="2"
            stroke-linejoin="round" />
          <path
            d="M1.5 1.05884L17.5 1.05884L17.5 18"
            stroke="#FEFEFE"
            stroke-width="2" />
        </svg>
        Start Your Project
      </button>
    </div>
    <div class="contact-information">
      <div class="contact-information-wrap">
        <div class="social-navigation">
          <span>Work mail:</span>
          <nav>
            <ul>
              <li>
                <a href="mailto:{{ $contact->email }}">{{ $contact->email }}</a>
              </li>
            </ul>
          </nav>
        </div>
        <div class="social-navigation">
          <span>Numbers:</span>
          <nav>
            <ul>
              <li>
                <a href="tel:{{ str_replace(array('-', ' '), array('',''), $contact->first_number ) }}">{{ $contact->first_number }}</a>
              </li>
              <li>
                <a href="tel:{{ str_replace(array('-', ' '), array('',''), $contact->second_number ) }}">{{ $contact->second_number }}</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div class="social-navigation social">
        <span>Socials:</span>
        <nav>
          <ul>
            <li>
              <a href="{{ $contact->twitter }}">X (Twitter)</a>
            </li>
            <li>
              <a href="{{ $contact->instagram }}">Instagram</a>
            </li>
            <li>
              <a href="{{ $contact->youtube }}">YouTube</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
    <div class="social-navigation-wrap">
      <div class="social-navigation social">
        <span>Socials:</span>
        <nav>
          <ul>
            <li>
              <a href="{{ $contact->twitter }}">X (Twitter)</a>
            </li>
            <li>
              <a href="{{ $contact->instagram }}">Instagram</a>
            </li>
            <li>
              <a href="{{ $contact->youtube }}">YouTube</a>
            </li>
          </ul>
        </nav>
      </div>
      <button class="start-project">
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0.5 12L11.5 1"
            stroke="#FEFEFE"
            stroke-linejoin="round" />
          <path d="M0.5 1L11.5 1L11.5 12" stroke="#FEFEFE" />
        </svg>
        Start Your Project
      </button>
    </div>
  </div>
  <div class="action mob">
    <a class="action-logo" href="main-page.html"> Harbstone </a>
    <a class="start-project" href="">
      <svg
        width="13"
        height="13"
        viewBox="0 0 13 13"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <path d="M1 12L12 1" stroke="#FEFEFE" stroke-linejoin="round" />
        <path d="M1 1L12 1L12 12" stroke="#FEFEFE" />
      </svg>
      Start Your Project
    </a>
  </div>
</div>