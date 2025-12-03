<div class="order">
    <div class="order-wrap">
        <div class="order-wrap__body">
            <h3>Have an idea? We can help!</h3>
            <button class="close-order">
                <svg
                        width="64"
                        height="50"
                        viewBox="0 0 64 50"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                            d="M18 14L45.9522 35.0635"
                            stroke="#242323"
                            stroke-width="3"
                    />
                    <path
                            d="M18.0273 35.0315L45.9796 13.968"
                            stroke="#242323"
                            stroke-width="3"
                    />
                </svg>
            </button>
            <form action="{{ route('feedback.send') }}" method="post" class="order-form feedback-form">
                @csrf
                <input type="text" name="honeypot"
                       style="display: none !important; opacity: 0; position: absolute; left: -9999px;"
                       tabindex="-1" autocomplete="off">
                <input type="hidden" name="form_time" id="formTime" value="{{ time() }}">
                <div class="inputs">
                    <input data-tippy="Error Name" name="name" placeholder="Your Name" type="text"/>
                    <input data-tippy="Error Email" name="email" placeholder="Your Email" type="email"/>
                    <input data-tippy="Error What's upp" name="whatsapp" placeholder="Your WhatsApp" type="tel"/>
                    <input data-tippy="Error Message"
                            name="message"
                            placeholder="Tell us about your project"
                            type="text"
                    />
                </div>
                <div class="order-price">
                    <h4>Project budget</h4>
                    <div class="order-price-choose">
                        <label for="">
                            <input checked name="price" type="radio" value="5-15k"/>
                            <span>5-15k</span>
                        </label>
                        <label for="">
                            <input name="price" type="radio" value="15-25k"/>
                            <span>15-25k</span>
                        </label>
                        <label for="">
                            <input name="price" type="radio" value="25-50k"/>
                            <span>25-50k</span>
                        </label>
                        <label for="">
                            <input name="price" type="radio" value="50-100k+"/>
                            <span>50-100k+</span>
                        </label>
                    </div>
                </div>
                <button class="send-btn">
                    <svg
                            width="19"
                            height="19"
                            viewBox="0 0 19 19"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                                d="M1.5 18L17.5 1.05884"
                                stroke="#FEFEFE"
                                stroke-width="2"
                                stroke-linejoin="round"
                        />
                        <path
                                d="M1.5 1.05884L17.5 1.05884L17.5 18"
                                stroke="#FEFEFE"
                                stroke-width="2"
                        />
                    </svg>
                    Send
                </button>
            </form>
        </div>
    </div>
</div>
<div class="wrap__bottom">
    <section class="feedback">
        <div class="container">
            <div class="feedback__body">
                <h2 class=" anim-fade">Let’s make it happen together!</h2>
                <form action="{{ route('feedback.send') }}" method="post" class="feedback-form" id="feedbackForm">
                    @csrf
                    <input type="text" name="honeypot"
                           style="display: none !important; opacity: 0; position: absolute; left: -9999px;"
                           tabindex="-1" autocomplete="off">
                    <input type="hidden" name="form_time" id="formTime" value="{{ time() }}">
                    <div class="feedback-form-inputs">
                        <input class=" anim-fade"
                                data-tippy="Error Name"
                                name="name"
                                placeholder="Your Name"
                                type="text"
                                maxlength="100"/>
                        <input class=" anim-fade"
                                data-tippy="Error Email"
                                name="email"
                                placeholder="Your Email"
                                type="email"
                                maxlength="100"/>
                        <input class=" anim-fade"
                                data-tippy="Error What's upp"
                                name="whatsapp"
                                placeholder="Your WhatsApp"
                                type="tel"
                                data-inputmask-regex=" [0-9] "
                                maxlength="20"/>
                        <input class=" anim-fade"
                                data-tippy="Error Message"
                                name="message"
                                placeholder="Tell us about your project"
                                type="text"
                                maxlength="1000"/>
                    </div>
                    <div class="feedback-form-action  anim-fade">
                        <div class="form-action-price">
                            <h3>Project budget</h3>
                            <div class="form-action-price-checker">
                                <label>
                                    <input name="price" type="radio" value="5-15k"/>
                                    <span>5-15k</span>
                                </label>
                                <label>
                                    <input name="price" type="radio" value="15-25k"/>
                                    <span>15-25k</span>
                                </label>
                                <label>
                                    <input name="price" type="radio" value="25-50k"/>
                                    <span>25-50k</span>
                                </label>
                                <label>
                                    <input name="price" type="radio" value="50-100k+"/>
                                    <span>50-100k+</span>
                                </label>
                            </div>
                        </div>
                        <button type="submit" class="form-action-send  anim-fade" id="submitBtn">
                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path d="M1.5 17.9998L17.5 1.05859" stroke="#242323" stroke-width="2"
                                      stroke-linejoin="round"/>
                                <path d="M1.5 1.05859L17.5 1.05859L17.5 17.9998" stroke="#242323" stroke-width="2"/>
                            </svg>
                            Send
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </section>
    <section class="contact">
        <div class="container">
            <div class="contact__body">
                <div class="contact__body-main">
                    <a class="logo  anim-fade" href="{{route('home')}}"> Harbstone </a>
                    <div class="contact-main-policy  anim-fade">
                        <p>© 2016-2025 Harbstone. All rights reserved.</p>
                        <a href="">Privacy Policy</a>
                    </div>
                </div>
                <div class="contact__body-info">
                    <div class="contact-info-main">
                        <div class="item  anim-fade">
                            <p>Work mail:</p>
                            <nav>
                                <ul>
                                    <li>
                                        <a href="mailto:{{ $contact->email }}">{{ $contact->email }}</a>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                        <div class="item  anim-fade">
                            <p>Numbers:</p>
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
                    <div class="contact-info-social  anim-fade">
                        <p>Socials:</p>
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
            </div>
        </div>
    </section>
    <footer class="footer">
        <div class="container">
            <div class="footer__body">
                @foreach($categories as $cat)
                    <div class="footer__body-fragment">
                        <h3>{{ $cat->name }}</h3>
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
                <div class="footer__body-fragment">
                    <h3>Company</h3>
                    <nav>
                        <ul>
                            <li>
                                <a href="{{route('about')}}">About Us</a>
                            </li>
                            <li>
                                <a href="{{ route('services') }}">Services</a>
                            </li>
                            <li>
                                <a href="{{route('contact')}}">Contacts</a>
                            </li>
                            <li>
                                <a href="{{route('eu')}}">EU Projects</a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    </footer>
</div>