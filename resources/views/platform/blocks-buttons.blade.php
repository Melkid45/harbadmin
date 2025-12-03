<div class="mb-4 bg-white d-flex flex-column gap-3 p-3 rounded shadow-sm">
    <h3 style="font-size: .875rem;" class="m-0 fw-medium text-body-emphasis">
        Content Blocks
    </h3>
    <div style="grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr;" class="d-grid gap-3">
        <button type="submit" form="post-form" formaction="{{ url()->current() }}/addBlock?type=gallery-3"
                class="border-0 w-[100px] p-0 bg-transparent">
            <img src="{{ asset('build/assets/buttons/1.png') }}" class="w-100" alt="">
        </button>
        <button type="submit" form="post-form" formaction="{{ url()->current() }}/addBlock?type=full-image"
                class="border-0 w-[100px] p-0 bg-transparent">
            <img src="{{ asset('build/assets/buttons/2.png') }}" class="w-100" alt="">
        </button>
        <button type="submit" form="post-form" formaction="{{ url()->current() }}/addBlock?type=full-info"
                class="border-0 w-[100px] p-0 bg-transparent">
            <img src="{{ asset('build/assets/buttons/3.png') }}" class="w-100" alt="">
        </button>
        <button type="submit" form="post-form" formaction="{{ url()->current() }}/addBlock?type=gallery-4"
                class="border-0 w-[100px] p-0 bg-transparent">
            <img src="{{ asset('build/assets/buttons/4.png') }}" class="w-100" alt="">
        </button>
        <button type="submit" form="post-form" formaction="{{ url()->current() }}/addBlock?type=mini-info"
                class="border-0 w-[100px] p-0 bg-transparent">
            <img src="{{ asset('build/assets/buttons/5.png') }}" class="w-100" alt="">
        </button>
        <button type="submit" form="post-form" formaction="{{ url()->current() }}/addBlock?type=info-2photos"
                class="border-0 w-[100px] p-0 bg-transparent">
            <img src="{{ asset('build/assets/buttons/6.png') }}" class="w-100" alt="">
        </button>
        <button type="submit" form="post-form" formaction="{{ url()->current() }}/addBlock?type=reels"
                class="border-0 w-[100px] p-0 bg-transparent">
            <img src="{{ asset('build/assets/buttons/7.png') }}" class="w-100" alt="">
        </button>
    </div>
</div>