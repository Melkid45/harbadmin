@foreach($celebrities as $item)
<a href="{{ route('works.show', $item->link) }}" class="frame-celebritie splide__slide">
    <img src="{{$item->photo}}" alt="" />
    <button class="frame-celebritie-watch">
        <svg
            width="11"
            height="13"
            viewBox="0 0 11 13"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
                d="M0 11.2679V1.77296C0 0.994204 0.85084 0.514306 1.5173 0.917161L9.55152 5.77359C10.2027 6.1672 10.1932 7.11497 9.53422 7.49542L1.5 12.134C0.833333 12.5189 0 12.0377 0 11.2679Z"
                fill="#FEFEFE" />
        </svg>
        Watch now
    </button>
    <div class="frame-celebritie-info">
        <h3>{{$item->name}}</h3>
        <p>
            {{$item->description}}
        </p>
    </div>
</a>
@endforeach