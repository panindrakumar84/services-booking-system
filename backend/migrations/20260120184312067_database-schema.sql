-- Up Migration
create table customers (
    id serial primary key,
    name varchar(50),
    email varchar(50),
    phone_number varchar(15),
    created_at timestamp default current_timestamp
);

create table providers (
    id serial primary key,
    name varchar(50),
    phone_number varchar(15),
    email varchar(50),
    available boolean,
    created_at timestamp default current_timestamp
);

create type booking_status as enum('pending', 'assigned', 'in_progress', 'completed', 'unassigned', 'rejected','canceled', 'no-show');

create type booking_service as enum('cleaning', 'plumbing', 'painting', 'civil', 'others');

create type booking_events_change_by as enum('system', 'customer', 'admin', 'provider');

create table bookings (
    id serial primary key,
    customer_id integer not null references customers(id) on delete cascade,
    provider_id integer references providers(id) on delete set null,
    service_type booking_service default 'others',
    description text,
    scheduled_time timestamp,
    address text,
    status booking_status not null default 'pending',
    retry_count integer default 0,
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp

);

create table booking_events(
    id serial primary key,
    booking_id integer not null references bookings(id) on delete cascade,
    old_status booking_status default 'pending',
    new_status booking_status default 'pending',
    change_by booking_events_change_by default 'system',
    notes text,
    created_at timestamp default current_timestamp
);

-- Down Migration
drop table if exists booking_events;
drop table if exists bookings;
drop table if exists customers;
drop table if exists providers;
drop type if exists booking_status;
drop type if exists booking_service;
drop type if exists booking_events_change_by;
