@extends('layouts.app')

@section('title', 'Harbstone — Contact`s')

@section('content')
<section class="bread">
  <div class="container">
    <div class="bread__body anim-bread">
      <a href="/">Main</a>
      <span>/</span>
      Contacts
    </div>
  </div>
</section>
<section class="contact-section">
  <div class="container">
    <div class="contact-section__body">
      <h1 class="main-title">Contacts</h1>
      <div class="contact-frame anim-left">
        <div class="contact-main">
          <div class="contact-main-action">
            <div class="main-action-telmail">
              <div class="item">
                <span>Work mail:</span>
                <nav>
                  <ul>
                    <li>
                      <a href="">{{ $contact->email}}</a>
                    </li>
                  </ul>
                </nav>
              </div>
              <div class="item">
                <span>Numbers:</span>
                <nav>
                  <ul>
                    <li>
                      <a href="">{{ $contact->first_number}}</a>
                    </li>
                    <li>
                      <a href="">{{ $contact->second_number}}</a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
            <div class="main-action-social">
              <span>Socials:</span>
              <nav>
                <ul>
                  <li>
                    <a href="{{ $contact->twitter}}">X (Twitter)</a>
                  </li>
                  <li>
                    <a href="{{ $contact->instagram}}">Instagram</a>
                  </li>
                  <li>
                    <a href="{{ $contact->youtube}}">YouTube</a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
          <div class="address-text">
            <span>Adress:</span>
            <p>{{ $contact->address}}</p>
          </div>
          <a href="#form" class="contact-main-project order-open">
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.5 18L17.5 1.05884" stroke="#FEFEFE" stroke-width="2" stroke-linejoin="round" />
              <path d="M1.5 1.05884L17.5 1.05884L17.5 18" stroke="#FEFEFE" stroke-width="2" />
            </svg>
            Start Your Project
          </a>
        </div>
        <div class="contact-address anim-right">
          <!-- <iframe src="https://snazzymaps.com/embed/739735" width="100%" height="100%" style="border:none;"></iframe> -->
          <a href="#form" class="contact-main-project order-open">
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.5 18L17.5 1.05884" stroke="#FEFEFE" stroke-width="2" stroke-linejoin="round" />
              <path d="M1.5 1.05884L17.5 1.05884L17.5 18" stroke="#FEFEFE" stroke-width="2" />
            </svg>
            Start Your Project
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
@endsection